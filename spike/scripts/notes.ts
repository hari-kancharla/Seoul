import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import type { NoteResult } from '../src/notes/main.ts'
import { save, serve } from './serve.ts'

function lineDiff(a: string, b: string) {
  const x = a.replace(/\n+$/, '').split('\n')
  const y = b.replace(/\n+$/, '').split('\n')
  const table = Array.from({ length: x.length + 1 }, () => new Array<number>(y.length + 1).fill(0))
  for (let i = x.length - 1; i >= 0; i--)
    for (let j = y.length - 1; j >= 0; j--)
      table[i][j] = x[i] === y[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
  const out: string[] = []
  let i = 0
  let j = 0
  while (i < x.length && j < y.length) {
    if (x[i] === y[j]) {
      i++
      j++
    } else if (table[i + 1][j] >= table[i][j + 1]) out.push(`- ${x[i++]}`)
    else out.push(`+ ${y[j++]}`)
  }
  while (i < x.length) out.push(`- ${x[i++]}`)
  while (j < y.length) out.push(`+ ${y[j++]}`)
  return out
}

const server = await serve(4319)
const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(`${server.url}/notes.html`)
await page.waitForFunction(() => window.__notes !== undefined, null, { timeout: 60000 })
const notes = (await page.evaluate(() => window.__notes)) as NoteResult[]
await browser.close()
await server.close()

const results = notes.map((n) => ({
  name: n.name,
  error: n.error,
  identical: n.input.replace(/\n+$/, '') === n.output.replace(/\n+$/, ''),
  stableOnSecondPass: n.output === n.again,
  diff: lineDiff(n.input, n.output),
  output: n.output,
}))
save('notes.json', results)

const report = results.map((r) => {
  const head = `### ${r.name}: ${r.error ? `error ${r.error}` : r.identical ? 'identical' : 'changed'}${r.stableOnSecondPass ? '' : ', not stable on a second pass'}`
  return r.identical ? head : `${head}\n\n\`\`\`diff\n${r.diff.join('\n')}\n\`\`\``
})
writeFileSync(resolve(import.meta.dirname, '..', 'results', 'notes-diff.md'), `${report.join('\n\n')}\n`)
const identical = results.filter((r) => r.identical).length
console.log(report.join('\n\n'))
console.log(`\n${identical} of ${results.length} notes came back identical. ${results.filter((r) => r.stableOnSecondPass).length} are stable on a second pass.`)
