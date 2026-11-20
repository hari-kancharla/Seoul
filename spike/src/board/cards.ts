import type { Edge, Node } from '@xyflow/react'

export type CardData = { title: string, meta: string, lines: number }

const words = ['Moon', 'Orion', 'Hubble', 'Trails', 'Temple', 'Rocket', 'Coffee', 'Flower', 'Saturn', 'Andromeda']

export function makeCards(count: number): { nodes: Node<CardData>[], edges: Edge[] } {
  const columns = Math.ceil(Math.sqrt(count))
  const nodes: Node<CardData>[] = []
  for (let i = 0; i < count; i++) {
    nodes.push({
      id: `n${i}`,
      type: 'card',
      position: { x: (i % columns) * 260, y: Math.floor(i / columns) * 180 },
      data: { title: `${words[i % words.length]} ${i}`, meta: `site${i % 37}.example`, lines: 1 + (i % 3) },
    })
  }
  const edges: Edge[] = []
  for (let i = 0; i + 1 < count; i += 10) {
    edges.push({ id: `e${i}`, source: `n${i}`, target: `n${i + 1}`, type: 'smoothstep' })
  }
  return { nodes, edges }
}
