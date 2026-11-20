import { describe, expect, test } from 'vitest'
import { htmlText, interfaceText } from './interface-text.ts'

const texts = (source: string, jsx = true) => interfaceText(source, jsx).map((p) => p.text.trim())

describe('interfaceText', () => {
  test('reads JSX text, attributes and nested expressions', () => {
    const source = `const v = <a title="Open it">Hi {n > 1 ? 'many' : <b>one</b>} there</a>`
    expect(texts(source)).toEqual(['Open it', 'Hi', 'many', 'one', 'there'])
  })

  test('skips comparisons, generics and regex literals', () => {
    const source = `const a = b < c && d > e\nconst m = new Map<string, number>()\nconst r = /'x;/g\n`
    expect(texts(source)).toEqual([])
  })

  test('reads template text but not its expressions', () => {
    // biome-ignore lint/suspicious/noTemplateCurlyInString: source text under test
    expect(texts('const t = `a ${x} b`', false)).toEqual(['a', 'b'])
  })

  test('reads html text outside tags and scripts', () => {
    const html = '<title>Seoul</title><script>let a = "x";</script>'
    expect(htmlText(html).map((p) => p.text)).toEqual(['Seoul'])
  })
})
