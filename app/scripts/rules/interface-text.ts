// Pulls the text a person could read out of a source file: string literals,
// template text, JSX text and JSX attribute values. Comments and code are skipped.

export type Piece = { text: string; offset: number }

const beforeExpression = new Set([...'([{,;:=!&|?+-*%<>~^}'])
const expressionKeywords = /(?:^|[^\w$])(?:return|typeof|case|do|else|in|of|yield|await|void)$/
const typeParameters = /^<\s*[A-Za-z_$][\w$]*\s*(?:,|extends\b)/

export function interfaceText(source: string, jsx: boolean): Piece[] {
  const pieces: Piece[] = []
  let i = 0

  const prevSignificant = (): string => {
    let j = i - 1
    while (j >= 0 && /\s/.test(source[j] ?? '')) j--
    return j < 0 ? '' : source.slice(Math.max(0, j - 7), j + 1)
  }

  const startsExpression = (): boolean => {
    const prev = prevSignificant()
    return prev === '' || beforeExpression.has(prev.at(-1) ?? '') || expressionKeywords.test(prev)
  }

  const isGeneric = (): boolean => typeParameters.test(source.slice(i, i + 80))

  const quoted = (quote: string): void => {
    const start = ++i
    while (i < source.length && source[i] !== quote && source[i] !== '\n') {
      if (source[i] === '\\') i++
      i++
    }
    pieces.push({ text: source.slice(start, i), offset: start })
    i++
  }

  const template = (): void => {
    i++
    let start = i
    while (i < source.length && source[i] !== '`') {
      if (source[i] === '\\') i += 2
      else if (source[i] === '$' && source[i + 1] === '{') {
        pieces.push({ text: source.slice(start, i), offset: start })
        i += 2
        code('}')
        i++
        start = i
      } else i++
    }
    pieces.push({ text: source.slice(start, i), offset: start })
    i++
  }

  const regex = (): void => {
    i++
    let inClass = false
    while (i < source.length && source[i] !== '\n') {
      const c = source[i]
      if (c === '\\') i++
      else if (c === '[') inClass = true
      else if (c === ']') inClass = false
      else if (c === '/' && !inClass) break
      i++
    }
    i++
  }

  const tag = (): 'open' | 'self' | 'close' => {
    const closing = source[i + 1] === '/'
    i++
    while (i < source.length && source[i] !== '>') {
      const c = source[i] ?? ''
      if (c === '"' || c === "'") quoted(c)
      else if (c === '{') {
        i++
        code('}')
        i++
      } else if (c === '/' && source[i + 1] === '>') {
        i += 2
        return 'self'
      } else i++
    }
    i++
    return closing ? 'close' : 'open'
  }

  const element = (): void => {
    if (tag() !== 'open') return
    let start = i
    while (i < source.length) {
      const c = source[i]
      if (c === '<' || c === '{') {
        pieces.push({ text: source.slice(start, i), offset: start })
        if (c === '{') {
          i++
          code('}')
          i++
        } else if (source[i + 1] === '/') {
          tag()
          return
        } else element()
        start = i
      } else i++
    }
  }

  function code(until: string): void {
    let depth = 0
    while (i < source.length) {
      const c = source[i] ?? ''
      const next = source[i + 1] ?? ''
      if (c === until && depth === 0) return
      if (c === '{') depth++
      else if (c === '}') depth--
      if (c === '/' && next === '/') {
        while (i < source.length && source[i] !== '\n') i++
      } else if (c === '/' && next === '*') {
        const end = source.indexOf('*/', i + 2)
        i = end < 0 ? source.length : end + 2
      } else if (c === '"' || c === "'") quoted(c)
      else if (c === '`') template()
      else if (c === '/' && startsExpression()) regex()
      else if (jsx && c === '<' && /[A-Za-z>]/.test(next) && startsExpression() && !isGeneric())
        element()
      else i++
    }
  }

  code('')
  return pieces.filter((p) => p.text.trim() !== '')
}

export function htmlText(source: string): Piece[] {
  const pieces: Piece[] = []
  const hidden = /<!--[\s\S]*?-->|<(script|style)\b[\s\S]*?<\/\1>|<[^>]*>/g
  let last = 0
  for (const m of source.matchAll(hidden)) {
    pieces.push({ text: source.slice(last, m.index), offset: last })
    last = m.index + m[0].length
  }
  pieces.push({ text: source.slice(last), offset: last })
  return pieces.filter((p) => p.text.trim() !== '')
}
