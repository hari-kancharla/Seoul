import { Background, BackgroundVariant, ReactFlow } from '@xyflow/react'
import { useMemo } from 'react'
import { CardNode } from './CardNode.tsx'
import { makeCards } from './cards.ts'
import { Ready } from './Ready.tsx'

const nodeTypes = { card: CardNode }

export function Board({ count, visibleOnly }: { count: number, visibleOnly: boolean }) {
  const { nodes, edges } = useMemo(() => makeCards(count), [count])
  return (
    <ReactFlow
      defaultNodes={nodes}
      defaultEdges={edges}
      nodeTypes={nodeTypes}
      defaultViewport={{ x: 0, y: 0, zoom: 1 }}
      minZoom={0.05}
      onlyRenderVisibleElements={visibleOnly}
    >
      <Background variant={BackgroundVariant.Dots} gap={24} size={1} />
      <Ready />
    </ReactFlow>
  )
}
