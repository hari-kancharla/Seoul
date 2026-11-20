import os from 'node:os'
import { chromium, type Page } from 'playwright'
import { save, serve, stats } from './serve.ts'

const count = 2000

async function panAndZoom(page: Page) {
  await page.mouse.move(720, 450)
  await page.mouse.down()
  for (let i = 1; i <= 90; i++) await page.mouse.move(720 - i * 8, 450 - i * 4)
  await page.mouse.up()
  await page.mouse.move(720, 450)
  for (let i = 0; i < 40; i++) {
    await page.mouse.wheel(0, 120)
    await page.waitForTimeout(16)
  }
  await page.mouse.down()
  for (let i = 1; i <= 90; i++) await page.mouse.move(720 + i * 6, 450 + i * 3)
  await page.mouse.up()
  for (let i = 0; i < 40; i++) {
    await page.mouse.wheel(0, -120)
    await page.waitForTimeout(16)
  }
}

async function measure(url: string, visibleOnly: boolean, cpuSlowdown: number) {
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpuSlowdown })
  const loadStart = Date.now()
  await page.goto(`${url}/board.html?count=${count}&visibleOnly=${visibleOnly ? 1 : 0}`)
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 })
  const readyMs = Date.now() - loadStart
  const rendered = await page.locator('.react-flow__node').count()
  await page.waitForTimeout(500)
  const viewport = () => page.locator('.react-flow__viewport').getAttribute('style')
  const before = await viewport()
  await page.evaluate(() => window.__startFrames())
  await panAndZoom(page)
  const frames = await page.evaluate(() => window.__stopFrames())
  const after = await viewport()
  if (cpuSlowdown === 1 && !visibleOnly) await page.screenshot({ path: 'results/board.png' })
  const version = browser.version()
  await browser.close()
  if (before === after) throw new Error('The viewport did not move')
  return { version, cpuSlowdown, visibleOnly, readyMs, renderedNodes: rendered, viewportBefore: before, viewportAfter: after, ...stats(frames) }
}

const server = await serve(4317)
const all = await measure(server.url, false, 1)
const slowed = await measure(server.url, false, 4)
const visible = await measure(server.url, true, 1)
await server.close()

const result = {
  measuredAt: new Date().toISOString(),
  machine: { cpus: os.cpus().length, cpu: os.cpus()[0]?.model, memoryGb: Math.round(os.totalmem() / 2 ** 30), platform: `${os.platform()} ${os.release()}` },
  browser: `chromium ${all.version} headless`,
  note: 'Headless Chromium paces frames at 60 Hz, so 16.7ms is the floor. cpuSlowdown4 runs the same pass with the CPU slowed 4 times so the work shows above that floor.',
  nodes: count,
  viewport: '1440x900',
  baseline: all,
  cpuSlowdown4: slowed,
  onlyRenderVisibleElements: visible,
}
save('speed-baseline.json', result)
console.log(JSON.stringify(result, null, 2))
if (all.median > 50) console.log(`Median ${all.median}ms is over 50ms. Run this script on a Mac before changing anything.`)
