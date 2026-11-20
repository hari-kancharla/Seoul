import { chromium } from 'playwright'
import { save, serve } from './serve.ts'

const expected = 'And so my fellow Americans, ask not what your country can do for you, ask what you can do for your country.'
const words = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean)

function wordErrors(reference: string, heard: string) {
  const r = words(reference)
  const h = words(heard)
  const d = Array.from({ length: r.length + 1 }, (_, i) => [i, ...new Array<number>(h.length).fill(0)])
  for (let j = 1; j <= h.length; j++) d[0][j] = j
  for (let i = 1; i <= r.length; i++)
    for (let j = 1; j <= h.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (r[i - 1] === h[j - 1] ? 0 : 1))
  return { errors: d[r.length][h.length], words: r.length }
}

const models = process.argv.slice(2).length ? process.argv.slice(2) : ['onnx-community/moonshine-tiny-ONNX', 'onnx-community/moonshine-base-ONNX']
const server = await serve(4320)
const results = []
for (const model of models) {
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.goto(`${server.url}/ears.html?model=${encodeURIComponent(model)}`)
  await page.waitForFunction(() => window.__ears !== undefined, null, { timeout: 600000 })
  const reply = await page.evaluate(() => window.__ears)
  const isolated = await page.evaluate(() => self.crossOriginIsolated)
  await browser.close()
  const last = reply?.ok ? reply.runs[reply.runs.length - 1] : undefined
  results.push({ ...reply, crossOriginIsolated: isolated, expected, wordErrors: last ? wordErrors(expected, last.text) : undefined })
}
await server.close()
save('ears.json', results)
console.log(JSON.stringify(results, null, 2))
