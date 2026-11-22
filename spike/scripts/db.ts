import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { type BrowserContext, type BrowserType, chromium, type Page, webkit } from 'playwright'
import type { DbReply } from '../src/db/worker.ts'
import { save, serve } from './serve.ts'

type Step = { path: string } & DbReply

async function open(page: Page, url: string, path: string): Promise<Step> {
  await page.goto(url)
  await page.waitForFunction(() => window.__db !== undefined, null, { timeout: 60000 })
  return { path, ...((await page.evaluate(() => window.__db)) as DbReply) }
}

async function reload(page: Page, path: string): Promise<Step> {
  await page.reload()
  await page.waitForFunction(() => window.__db !== undefined, null, { timeout: 60000 })
  return { path, ...((await page.evaluate(() => window.__db)) as DbReply) }
}

async function persistent(type: BrowserType, url: string) {
  const profile = mkdtempSync(join(tmpdir(), `seoul-${type.name()}-`))
  const token = `t${Date.now()}`
  const steps: Step[] = []
  let context: BrowserContext = await type.launchPersistentContext(profile)
  let page = await context.newPage()
  steps.push(await open(page, `${url}/db.html?step=write&token=${token}&rows=100`, 'write 100 rows'))
  steps.push(await open(page, `${url}/db.html?step=read`, 'read after navigating'))
  steps.push(await reload(page, 'read after reload'))
  const version = context.browser()?.version() ?? ''
  await context.close()
  context = await type.launchPersistentContext(profile)
  page = await context.newPage()
  steps.push(await open(page, `${url}/db.html?step=read`, 'read after quitting and relaunching the browser'))
  await context.close()
  rmSync(profile, { recursive: true, force: true })
  const kept = steps.slice(1).every((s) => s.ok && s.count === 100 && s.tokens.length === 1 && s.tokens[0] === token)
  return { browser: `${type.name()} ${version}`.trim(), profile: 'persistent', token, kept, steps }
}

async function ephemeral(type: BrowserType, url: string) {
  const browser = await type.launch()
  const page = await (await browser.newContext()).newPage()
  const step = await open(page, `${url}/db.html?step=write&token=x&rows=1`, 'write in an ephemeral context')
  await browser.close()
  return { browser: type.name(), profile: 'ephemeral', step }
}

const server = await serve(4318)
const results = []
for (const type of [chromium, webkit]) {
  try {
    results.push(await persistent(type, server.url))
    results.push(await ephemeral(type, server.url))
  } catch (error) {
    results.push({ browser: type.name(), kept: false, error: String(error) })
  }
}
await server.close()
save('db.json', results)
console.log(JSON.stringify(results, null, 2))
