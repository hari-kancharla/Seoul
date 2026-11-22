import { type AutomaticSpeechRecognitionOutput, pipeline } from '@huggingface/transformers'

export type EarsRequest = { model: string, audio: Float32Array, runs: number }
export type EarsReply =
  | { ok: true, model: string, loadMs: number, runs: { ms: number, text: string }[] }
  | { ok: false, error: string }

self.onmessage = async (event: MessageEvent<EarsRequest>) => {
  try {
    const { model, audio, runs } = event.data
    const loadStart = performance.now()
    const ears = await pipeline('automatic-speech-recognition', model, { device: 'wasm', dtype: 'fp32' })
    const loadMs = performance.now() - loadStart
    const results: { ms: number, text: string }[] = []
    for (let i = 0; i < runs; i++) {
      const start = performance.now()
      const output = (await ears(audio)) as AutomaticSpeechRecognitionOutput
      results.push({ ms: performance.now() - start, text: output.text })
    }
    const reply: EarsReply = { ok: true, model, loadMs, runs: results }
    self.postMessage(reply)
  } catch (error) {
    const reply: EarsReply = { ok: false, error: error instanceof Error ? `${error.name}: ${error.message}` : String(error) }
    self.postMessage(reply)
  }
}
