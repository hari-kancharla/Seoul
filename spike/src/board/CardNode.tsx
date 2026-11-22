import { Handle, type Node, type NodeProps, Position } from '@xyflow/react'
import type { CardData } from './cards.ts'

export function CardNode({ data }: NodeProps<Node<CardData>>) {
  return (
    <div className="card">
      <Handle type="target" position={Position.Left} />
      <div className="picture" />
      <div className="title">{data.title}</div>
      {Array.from({ length: data.lines }, (_, i) => (
        <div key={i} className="line">
          A line of card text that wraps like a short note does
        </div>
      ))}
      <div className="meta">{data.meta}</div>
      <Handle type="source" position={Position.Right} />
    </div>
  )
}
