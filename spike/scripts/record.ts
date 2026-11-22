import { chromium } from 'playwright'
import { serve } from './serve.ts'

const server = await serve(4321)
const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, recordVideo: { dir: 'results/video', size: { width: 1440, height: 900 } } })
const page = await context.newPage()
await page.goto(`${server.url}/board.html?count=2000`)
await page.waitForFunction(() => window.__ready === true)
await page.mouse.move(720, 450)
await page.mouse.down()
for (let i = 1; i <= 60; i++) await page.mouse.move(720 - i * 8, 450 - i * 4)
await page.mouse.up()
for (let i = 0; i < 40; i++) {
  await page.mouse.wheel(0, 120)
  await page.waitForTimeout(40)
}
await page.waitForTimeout(800)
for (let i = 0; i < 30; i++) {
  await page.mouse.wheel(0, -120)
  await page.waitForTimeout(40)
}
await page.waitForTimeout(500)
await context.close()
await browser.close()
await server.close()
