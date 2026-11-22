import { useNodesInitialized } from '@xyflow/react'
import { useEffect } from 'react'

export function Ready() {
  const initialized = useNodesInitialized()
  useEffect(() => {
    if (initialized) window.__ready = true
  }, [initialized])
  return null
}
