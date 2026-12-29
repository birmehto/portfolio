import { useEffect, useRef, useState } from 'react'
import { mountEmblem, type EmblemController } from '../../engine'

export function EmblemCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const controllerRef = useRef<EmblemController | null>(null)
  const [expanded, setExpanded] = useState(true)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const controller = mountEmblem(canvas)
    controllerRef.current = controller

    return () => {
      controller.dispose()
      controllerRef.current = null
    }
  }, [])

  function handleToggle() {
    controllerRef.current?.toggle()
    setExpanded((prev) => !prev)
  }

  function handleReset() {
    controllerRef.current?.reset()
    setExpanded(true)
  }

  return (
    <div className="machine">
      <div className="orbital-ring orbital-ring--outer" aria-hidden="true" />
      <div className="orbital-ring orbital-ring--inner" aria-hidden="true" />
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        tabIndex={0}
        aria-label="Interactive 3D Flutter emblem. Drag or use arrow keys to rotate, space to toggle layers, R to reset."
      />
      <div className="controls">
        <small>↔ Drag to spin</small>
        <div className="control-actions">
          <button type="button" onClick={handleReset} title="Reset view (R)">
            ↺ Reset
          </button>
          <button type="button" onClick={handleToggle}>
            {expanded ? '− Collapse' : '+ Expand'}
          </button>
        </div>
      </div>
    </div>
  )
}
