import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { preview } from 'vite'

const root = resolve(import.meta.dirname, '..')

export async function serve(port: number) {
  const server = await preview({ root, logLevel: 'warn', preview: { port, strictPort: true } })
  return { url: `http://localhost:${port}`, close: () => server.close() }
}

export function save(name: string, data: unknown) {
  mkdirSync(resolve(root, 'results'), { recursive: true })
  writeFileSync(resolve(root, 'results', name), `${JSON.stringify(data, null, 2)}\n`)
}

export function stats(values: number[]) {
  const sorted = [...values].sort((a, b) => a - b)
  const at = (q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]
  const round = (n: number) => Math.round(n * 10) / 10
  return { frames: sorted.length, median: round(at(0.5)), p95: round(at(0.95)), worst: round(sorted[sorted.length - 1]) }
}
