import type { DbReply, DbRequest } from './worker.ts'

declare global {
  interface Window {
    __db?: DbReply
  }
}

const params = new URLSearchParams(location.search)
const request: DbRequest = {
  step: params.get('step') === 'write' ? 'write' : 'read',
  token: params.get('token') ?? '',
  rows: Number(params.get('rows') ?? 100),
}

const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
worker.onmessage = (event: MessageEvent<DbReply>) => {
  window.__db = event.data
  document.body.append(JSON.stringify(event.data))
}
worker.onerror = (event) => {
  window.__db = { ok: false, error: `worker error: ${event.message}` }
}
worker.postMessage(request)
