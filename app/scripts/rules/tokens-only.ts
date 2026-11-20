import { extname, join, relative, sep } from 'node:path'
import {
  appRoot,
  type Finding,
  finish,
  lineAt,
  listFiles,
  readText,
  rootFromArgs,
} from './files.ts'
import { namedColorsIn } from './named-colors.ts'

// The one file allowed to hold literal values: it maps design/tokens.css into Tailwind.
const tokenMap = join('src', 'styles', 'theme.css')

const patterns: { re: RegExp; what: string }[] = [
  {
    re: /(?<![\w&])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})\b/g,
    what: 'a raw hex color',
  },
  {
    re: /\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix)\(/g,
    what: 'a raw color function',
  },
  {
    re: /\b(?:border(?:-[a-z]+)*-radius|box-shadow|font-size)\s*:(?!\s*var\()\s*[^;}\n]+/g,
    what: 'a literal radius, shadow or font size',
  },
  {
    re: /\b(?:borderRadius|boxShadow|fontSize)\s*:(?!\s*['"`]var\()\s*[^,}\n]+/g,
    what: 'a literal radius, shadow or font size',
  },
  {
    re: /\b(?:color|background|backgroundColor|borderColor|outlineColor|fill|stroke)\s*:\s*['"`](?!var\(|currentColor|transparent|inherit|none)[^'"`]*['"`]/g,
    what: 'a literal color',
  },
  {
    re: /(?<![\w-])(?:bg|text|border(?:-[trblxyse])?|ring|outline|fill|stroke|shadow|rounded(?:-[a-z]{1,2})?|decoration|accent|caret|divide|from|via|to|placeholder)-\[[^\]]+\]/g,
    what: 'a Tailwind arbitrary value instead of a token',
  },
]

function stripComments(text: string): string {
  return text
    .replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ' '))
    .replace(
      /(^|[^:'"`\\])\/\/[^\n]*/g,
      (c, lead: string) => lead + ' '.repeat(c.length - lead.length),
    )
}

const root = rootFromArgs(process.argv) ?? appRoot
const sources = listFiles(join(root, 'src'), (p) => {
  const ext = extname(p)
  if (!['.ts', '.tsx', '.css'].includes(ext)) return false
  if (/\.test\.tsx?$/.test(p)) return false
  return relative(root, p).split(sep).join(sep) !== tokenMap
})

const findings: Finding[] = []
for (const file of sources) {
  const text = stripComments(readText(file))
  for (const { re, what } of patterns) {
    for (const m of text.matchAll(re)) {
      findings.push({ file, line: lineAt(text, m.index), message: `${what}: ${m[0].trim()}` })
    }
  }
  if (extname(file) === '.css') {
    for (const { index, name } of namedColorsIn(text)) {
      findings.push({ file, line: lineAt(text, index), message: `a named color: ${name}` })
    }
  }
}
finish('tokens-only', root, findings)
