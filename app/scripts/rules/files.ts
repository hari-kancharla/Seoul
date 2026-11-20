import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

export type Finding = { file: string; line: number; message: string }

const skippedDirs = new Set([
  'node_modules',
  'dist',
  'artifacts',
  'test-results',
  'playwright-report',
  '.git',
])

export const appRoot = resolve(import.meta.dirname, '../..')

export function rootFromArgs(argv: string[]): string | undefined {
  const at = argv.indexOf('--root')
  return at >= 0 ? resolve(argv[at + 1] ?? '.') : undefined
}

export function listFiles(dir: string, keep: (path: string) => boolean): string[] {
  let entries: string[]
  try {
    entries = readdirSync(dir)
  } catch {
    return []
  }
  const found: string[] = []
  for (const name of entries) {
    if (skippedDirs.has(name)) continue
    const path = join(dir, name)
    if (statSync(path).isDirectory()) found.push(...listFiles(path, keep))
    else if (keep(path)) found.push(path)
  }
  return found.sort()
}

export function readText(path: string): string {
  return readFileSync(path, 'utf8')
}

export function lineAt(text: string, offset: number): number {
  let line = 1
  for (let i = 0; i < offset && i < text.length; i++) if (text[i] === '\n') line++
  return line
}

export function finish(rule: string, root: string, findings: Finding[]): void {
  if (findings.length === 0) {
    console.log(`${rule}: ok`)
    return
  }
  for (const f of findings) console.error(`${relative(root, f.file)}:${f.line} ${f.message}`)
  console.error(`${rule}: ${findings.length} problem${findings.length === 1 ? '' : 's'}`)
  process.exitCode = 1
}
