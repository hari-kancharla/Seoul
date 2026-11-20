import '@xyflow/react/dist/style.css'
import './board.css'
import { createRoot } from 'react-dom/client'
import { Board } from './Board.tsx'

declare global {
  interface Window {
    __ready?: boolean
    __frames?: number[]
    __startFrames: () => void
    __stopFrames: () => number[]
  }
}

const params = new URLSearchParams(location.search)
const count = Number(params.get('count') ?? 2000)
const visibleOnly = params.get('visibleOnly') === '1'

let recording = false
let last = 0
const frames: number[] = []
function tick(now: number) {
  if (!recording) return
  if (last) frames.push(now - last)
  last = now
  requestAnimationFrame(tick)
}
window.__startFrames = () => {
  frames.length = 0
  last = 0
  recording = true
  requestAnimationFrame(tick)
}
window.__stopFrames = () => {
  recording = false
  return frames.slice()
}

const root = document.getElementById('root')
if (root) createRoot(root).render(<Board count={count} visibleOnly={visibleOnly} />)
