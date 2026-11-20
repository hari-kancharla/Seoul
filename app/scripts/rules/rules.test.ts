import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, describe, expect, test } from 'vitest'

const scripts = import.meta.dirname
const made: string[] = []

function project(files: Record<string, string>): string {
  const root = mkdtempSync(join(tmpdir(), 'rules-'))
  made.push(root)
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  return root
}

function run(rule: string, root: string) {
  const result = spawnSync(process.execPath, [join(scripts, `${rule}.ts`), '--root', root], {
    encoding: 'utf8',
  })
  return { code: result.status, out: result.stdout + result.stderr }
}

afterEach(() => {
  for (const root of made.splice(0)) rmSync(root, { recursive: true, force: true })
})

const clean = `export function Card() {
  return <div className="rounded-card bg-surface text-card-title shadow-card">Open</div>
}
`

describe('tokens-only', () => {
  test('passes on token classes', () => {
    expect(run('tokens-only', project({ 'src/Card.tsx': clean })).code).toBe(0)
  })

  test.each([
    ['a hex color', 'src/Card.tsx', `export const c = { color: '#15171A' }\n`],
    ['a color function', 'src/a.css', '.a { color: rgba(0, 0, 0, 0.5) }\n'],
    ['a literal radius', 'src/a.css', '.a { border-radius: 12px }\n'],
    ['a literal shadow', 'src/a.css', '.a { box-shadow: 0 1px 2px black }\n'],
    ['a literal font size', 'src/Card.tsx', 'export const s = { fontSize: 13 }\n'],
    ['a named color', 'src/Card.tsx', `export const s = { background: 'white' }\n`],
    ['a named color in CSS', 'src/a.css', '.a { color: white }\n'],
    ['a named border color in CSS', 'src/a.css', '.a { border: 1px solid red }\n'],
    ['an arbitrary class', 'src/Card.tsx', clean.replace('rounded-card', 'rounded-[12px]')],
    ['an arbitrary text size', 'src/Card.tsx', clean.replace('text-card-title', 'text-[15px]')],
  ])('fails on %s', (_name, path, text) => {
    const result = run('tokens-only', project({ [path]: text }))
    expect(result.code).toBe(1)
    expect(result.out).toContain(path)
  })

  test('passes on spaced token references', () => {
    const root = project({
      'src/a.css': '.a { font-size: var(--x); border: 1px solid var(--hair); color: var(--ink) }\n',
      'src/s.ts': `export const s = { fontSize: 'var(--x)', borderRadius: 'var(--radius-card)' }\n`,
    })
    expect(run('tokens-only', root).code).toBe(0)
  })

  test('allows the token map itself', () => {
    const root = project({ 'src/styles/theme.css': '@theme { --text-ui: 13px }\n' })
    expect(run('tokens-only', root).code).toBe(0)
  })
})

describe('banned-words', () => {
  test('passes on plain words', () => {
    expect(run('banned-words', project({ 'src/Card.tsx': clean })).code).toBe(0)
  })

  test.each([
    ['JSX text', clean.replace('Open', 'Supercharge your day')],
    ['an attribute', clean.replace('<div', '<div aria-label="Ask the assistant"')],
    ['a string', `export const title = 'Welcome back'\n`],
    // biome-ignore lint/suspicious/noTemplateCurlyInString: source text under test
    ['a template', 'export const t = (n: number) => `${n} AI picks`\n'],
    ['an em dash', clean.replace('Open', 'Open \u2014 now')],
    ['a semicolon', clean.replace('Open', 'Open; then close')],
  ])('fails on %s', (_name, text) => {
    const result = run('banned-words', project({ 'src/Card.tsx': text }))
    expect(result.code).toBe(1)
    expect(result.out).toContain('src/Card.tsx:')
  })

  test('reads HTML entities as characters, not semicolons', () => {
    const text = clean.replace('Open', 'Notes &amp; links, it&apos;s &#8217;')
    expect(run('banned-words', project({ 'src/Card.tsx': text })).code).toBe(0)
  })

  test('fails on index.html text', () => {
    const result = run('banned-words', project({ 'index.html': '<title>Smart notes</title>\n' }))
    expect(result.code).toBe(1)
  })

  test('ignores comments and code names', () => {
    const text = `// the magic number\nconst smartIndex = 1\nexport const n = smartIndex\n`
    expect(run('banned-words', project({ 'src/n.ts': text })).code).toBe(0)
  })
})

describe('file-length', () => {
  const lines = (n: number) => 'export const a = 1\n'.repeat(n)

  test('passes at 300 lines', () => {
    expect(run('file-length', project({ 'src/a.ts': lines(300) })).code).toBe(0)
  })

  test('fails at 301 lines', () => {
    const result = run('file-length', project({ 'src/a.ts': lines(301) }))
    expect(result.code).toBe(1)
    expect(result.out).toContain('src/a.ts')
  })

  test('skips node_modules', () => {
    expect(run('file-length', project({ 'node_modules/x/a.js': lines(400) })).code).toBe(0)
  })
})
