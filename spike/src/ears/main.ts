import type { EarsReply, EarsRequest } from './worker.ts'

declare global {
  interface Window {
    __ears?: EarsReply & { decodeMs?: number, seconds?: number }
  }
}

const params = new URLSearchParams(location.search)
const model = params.get('model') ?? 'onnx-community/moonshine-tiny-ONNX'

async function start() {
  const decodeStart = performance.now()
  const bytes = await (await fetch('/clip.wav')).arrayBuffer()
  const context = new OfflineAudioContext(1, 1, 16000)
  const decoded = await context.decodeAudioData(bytes)
  const audio = decoded.getChannelData(0)
  const decodeMs = performance.now() - decodeStart
  const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })
  worker.onmessage = (event: MessageEvent<EarsReply>) => {
    window.__ears = { ...event.data, decodeMs, seconds: decoded.duration }
  }
  const request: EarsRequest = { model, audio, runs: 3 }
  worker.postMessage(request, [audio.buffer])
}

start().catch((error) => {
  window.__ears = { ok: false, error: String(error) }
})
