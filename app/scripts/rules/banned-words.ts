import { existsSync } from 'node:fs'
import { extname, join } from 'node:path'
import {
  appRoot,
  type Finding,
  finish,
  lineAt,
  listFiles,
  readText,
  rootFromArgs,
} from './files.ts'
import { htmlText, interfaceText, type Piece } from './interface-text.ts'

export const bannedWords = [
  'AI',
  'smart',
  'magic',
  'assistant',
  'copilot',
  'second brain',
  'supercharge',
  'welcome back',
]

const wordPattern = new RegExp(`\\b(?:${bannedWords.join('|').replace(/ /g, '\\s+')})\\b`, 'gi')
const marks: { re: RegExp; what: string }[] = [
  { re: /\u2014|&mdash;|&#8212;|&#x2014;|\\u2014/gi, what: 'an em dash' },
  { re: /(?<!&(?:[a-zA-Z]+|#\d+|#x[0-9a-fA-F]+));/g, what: 'a semicolon' },
]

const root = rootFromArgs(process.argv) ?? appRoot
const files = listFiles(join(root, 'src'), (p) => {
  if (/\.test\.tsx?$/.test(p)) return false
  return ['.ts', '.tsx', '.html'].includes(extname(p))
})
const page = join(root, 'index.html')
if (existsSync(page)) files.push(page)

const findings: Finding[] = []
for (const file of files) {
  const source = readText(file)
  const ext = extname(file)
  const pieces: Piece[] = ext === '.html' ? htmlText(source) : interfaceText(source, ext === '.tsx')
  for (const piece of pieces) {
    for (const m of piece.text.matchAll(wordPattern)) {
      const line = lineAt(source, piece.offset + m.index)
      findings.push({ file, line, message: `banned word in interface text: "${m[0]}"` })
    }
    for (const { re, what } of marks) {
      for (const m of piece.text.matchAll(re)) {
        const line = lineAt(source, piece.offset + m.index)
        findings.push({ file, line, message: `${what} in interface text: "${piece.text.trim()}"` })
      }
    }
  }
}
finish('banned-words', root, findings)
