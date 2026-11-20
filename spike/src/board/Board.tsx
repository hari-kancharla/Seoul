import { Background, BackgroundVariant, ReactFlow, useNodesInitialized } from '@xyflow/react'
import { useEffect, useMemo } from 'react'
import { CardNode } from './CardNode.tsx'
import { makeCards } from './cards.ts'

const nodeTypes = { card: CardNode }

function Ready() {
  const initialized = useNodesInitialized()
  useEffect(() => {
    if (initialized) window.__ready = true
  }, [initialized])
  return null
}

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
