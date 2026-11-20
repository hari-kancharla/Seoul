import { existsSync } from 'node:fs'
import { extname, resolve } from 'node:path'
import { appRoot, type Finding, finish, listFiles, readText, rootFromArgs } from './files.ts'

export const maxLines = 300

const checked = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.css', '.html', '.swift'])

function countLines(text: string): number {
  if (text.length === 0) return 0
  const lines = text.split('\n').length
  return text.endsWith('\n') ? lines - 1 : lines
}

const given = rootFromArgs(process.argv)
const root = given ?? appRoot
const roots = given ? [given] : [appRoot, resolve(appRoot, '../shell-mac')].filter(existsSync)

const findings: Finding[] = []
for (const dir of roots) {
  for (const file of listFiles(dir, (p) => checked.has(extname(p)))) {
    const lines = countLines(readText(file))
    if (lines > maxLines) {
      findings.push({ file, line: lines, message: `has ${lines} lines, the limit is ${maxLines}` })
    }
  }
}
finish('file-length', root, findings)
