export interface EmblemController {
  toggle: () => void
  reset: () => void
  dispose: () => void
}

const DEFAULT_ANGLE = 0.62
const DEFAULT_TILT = 0.55
const MIN_TILT = 0.27
const MAX_TILT = 0.88
const MAX_CANVAS_SIZE = 1600
const BASE_SIZE = 600
const ORIGIN_X = 300
const ORIGIN_Y = 303

export function mountEmblem(canvas: HTMLCanvasElement): EmblemController {
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return {
      toggle: () => {},
      reset: () => {},
      dispose: () => {},
    }
  }

  let angle = DEFAULT_ANGLE
  let targetAngle = DEFAULT_ANGLE
  let tilt = DEFAULT_TILT
  let targetTilt = DEFAULT_TILT
  let spread = 1
  let targetSpread = 1
  let velocityX = 0
  let velocityY = 0
  let idleTime = 0
  let lastTimestamp = 0

  let isDragging = false
  let isVisible = true
  let isPageVisible = !document.hidden
  let pointerX = 0
  let pointerY = 0
  let lastMoveTime = 0
  let frameId = 0

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

  const createLinearGradient = (colors: string[], halfWidth = 211) => {
    const gradient = ctx.createLinearGradient(-halfWidth, 0, halfWidth, 0)
    const lastIndex = colors.length - 1
    colors.forEach((color, index) => {
      gradient.addColorStop(index / lastIndex, color)
    })
    return gradient
  }

  const drawPolygon = (points: readonly (readonly [number, number])[], color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    points.forEach(([x, y], index) => {
      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })
    ctx.closePath()
    ctx.fill()
  }

  function draw(bobOffset = 0, swayOffset = 0) {
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cssWidth = canvas.clientWidth || BASE_SIZE
    const size = Math.min(MAX_CANVAS_SIZE, Math.max(240, Math.round(cssWidth * dpr)))

    if (size !== canvas.width || size !== canvas.height) {
      canvas.width = size
      canvas.height = size
    }

    const scale = size / BASE_SIZE
    const centerY = ORIGIN_Y + bobOffset
    ctx.setTransform(scale, 0, 0, scale, ORIGIN_X * scale, centerY * scale)
    ctx.clearRect(-310, -330, 620, 660)

    const renderAngle = angle + swayOffset
    const cosA = Math.cos(renderAngle)
    const sinA = Math.sin(renderAngle)
    const sinT = Math.sin(tilt)
    const cosT = Math.cos(tilt)

    const setPlaneTransform = (z: number) => {
      ctx.setTransform(
        scale * cosA,
        scale * sinT * sinA,
        -scale * sinA,
        scale * sinT * cosA,
        scale * ORIGIN_X,
        scale * (centerY - z * cosT),
      )
    }

    const traceLayer = (z: number, halfSize = 162, radius = 37) => {
      setPlaneTransform(z)
      ctx.beginPath()
      ctx.roundRect(-halfSize, -halfSize, halfSize * 2, halfSize * 2, radius)
      ctx.setTransform(scale, 0, 0, scale, scale * ORIGIN_X, scale * centerY)
    }

    const steelGradient = createLinearGradient([
      '#111111',
      '#898988',
      '#414143',
      '#272729',
      '#151516',
      '#101010',
      '#555557',
      '#202022',
      '#101011',
      '#363638',
    ])
    const accentGradient = createLinearGradient([
      '#ff4200',
      '#ff9a35',
      '#ff5a00',
      '#ff3900',
      '#ffb23a',
      '#ff4b00',
    ])
    const topFaceGradient = createLinearGradient([
      '#646467',
      '#353538',
      '#242426',
      '#19191b',
    ])

    // Ambient glow behind the stack intensifies slightly with spread
    const haloRadius = 258 + spread * 24
    const halo = ctx.createRadialGradient(0, 12, 46, 0, 12, haloRadius)
    halo.addColorStop(0, spread > 0.2 ? '#ff520075' : '#ff52004a')
    halo.addColorStop(1, '#ff440000')
    ctx.fillStyle = halo
    ctx.fillRect(-300, -320, 600, 640)

    // Render 5 stacked layers from bottom (-2) to top (2)
    for (let layer = -2; layer <= 2; layer++) {
      const z = layer * (29 + spread * 22)
      const isCoreLayer = layer === 0

      ctx.fillStyle = isCoreLayer ? accentGradient : steelGradient
      for (let thickness = -14; thickness < 13; thickness += 1.25) {
        traceLayer(z + thickness)
        ctx.fill()
      }

      traceLayer(z + 13)
      ctx.fillStyle = isCoreLayer ? '#ff8830' : layer === -1 ? '#aa3108' : topFaceGradient

      if (isCoreLayer) {
        ctx.shadowColor = '#ff4300'
        ctx.shadowBlur = (28 + spread * 12) * scale
      }

      ctx.fill()
      ctx.shadowBlur = 0
      ctx.lineWidth = 1.3
      ctx.strokeStyle = isCoreLayer ? '#ffd497' : '#ffffff6b'
      ctx.stroke()

      if (layer === 1) {
        traceLayer(z - 13)
        ctx.strokeStyle = '#ff5500'
        ctx.stroke()
      }

      if (layer !== 2) continue

      // Top bezel ring
      traceLayer(z + 13, 152, 30)
      ctx.strokeStyle = '#ffffff23'
      ctx.stroke()

      // Corner screws & Flutter emblem
      setPlaneTransform(z + 13)
      for (const sx of [-129, 129]) {
        for (const sy of [-129, 129]) {
          ctx.fillStyle = '#101012'
          ctx.beginPath()
          ctx.arc(sx, sy, 6, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()

          ctx.fillStyle = '#737375'
          ctx.fillRect(sx - 3, sy - 1, 6, 2)
        }
      }

      ctx.rotate(-0.25)
      ctx.scale(1.1, 1.1)

      drawPolygon(
        [
          [-78, 6],
          [6, -78],
          [58, -78],
          [-52, 32],
        ],
        '#ffffff',
      )
      drawPolygon(
        [
          [-44, 40],
          [6, -10],
          [58, -10],
          [-18, 66],
        ],
        '#eeeeee',
      )
      drawPolygon(
        [
          [-18, 14],
          [46, 78],
          [-6, 78],
          [-44, 40],
        ],
        '#bbbbbb',
      )
      drawPolygon(
        [
          [-18, 14],
          [8, 40],
          [-18, 66],
          [-44, 40],
        ],
        '#ffffff',
      )

      // Status LED bars with subtle running pulse
      ctx.rotate(0.25)
      const pulseIndex = Math.floor(idleTime * 3.2) % 8
      for (let i = 0; i < 8; i++) {
        const isLit = !reducedMotion.matches && i === pulseIndex
        ctx.fillStyle = isLit ? '#ffd0a6' : '#ff5d21'
        ctx.fillRect(57 + i * 6, 113, 3, 10)
      }
    }
  }

  function animate(timestamp: number) {
    frameId = 0
    if (!isVisible || !isPageVisible) {
      lastTimestamp = 0
      return
    }

    const dt = lastTimestamp ? Math.min(0.05, (timestamp - lastTimestamp) / 1000) : 0.016
    lastTimestamp = timestamp

    const easing = reducedMotion.matches ? 1 : 0.14

    if (!isDragging) {
      if (Math.abs(velocityX) > 0.0001 || Math.abs(velocityY) > 0.0001) {
        targetAngle += velocityX
        targetTilt = Math.max(MIN_TILT, Math.min(MAX_TILT, targetTilt + velocityY))
        velocityX *= 0.91
        velocityY *= 0.91
      } else {
        velocityX = 0
        velocityY = 0
      }
    }

    spread += (targetSpread - spread) * easing
    angle += (targetAngle - angle) * easing
    tilt += (targetTilt - tilt) * easing

    const shouldIdleAnimate = !reducedMotion.matches && !isDragging
    if (shouldIdleAnimate) {
      idleTime += dt
    }

    const bobOffset = reducedMotion.matches ? 0 : Math.sin(idleTime * 1.45) * 6.5
    const swayOffset = reducedMotion.matches ? 0 : Math.sin(idleTime * 0.72) * 0.045

    draw(bobOffset, swayOffset)

    const isSettling =
      Math.abs(targetSpread - spread) > 0.003 ||
      Math.abs(targetAngle - angle) > 0.002 ||
      Math.abs(targetTilt - tilt) > 0.002 ||
      Math.abs(velocityX) > 0.0001 ||
      Math.abs(velocityY) > 0.0001

    if (shouldIdleAnimate || isSettling) {
      frameId = window.requestAnimationFrame(animate)
    } else {
      spread = targetSpread
      angle = targetAngle
      tilt = targetTilt
    }
  }

  function schedule() {
    if (!frameId && isVisible && isPageVisible) {
      frameId = window.requestAnimationFrame(animate)
    }
  }

  function toggle() {
    targetSpread = targetSpread ? 0 : 1
    if (reducedMotion.matches) spread = targetSpread
    schedule()
  }

  function reset() {
    velocityX = 0
    velocityY = 0
    targetAngle = DEFAULT_ANGLE
    targetTilt = DEFAULT_TILT
    targetSpread = 1
    if (reducedMotion.matches) {
      angle = targetAngle
      tilt = targetTilt
      spread = targetSpread
    }
    schedule()
  }

  const handlePointerDown = (event: PointerEvent) => {
    isDragging = true
    velocityX = 0
    velocityY = 0
    pointerX = event.clientX
    pointerY = event.clientY
    lastMoveTime = performance.now()
    canvas.setPointerCapture(event.pointerId)
    schedule()
  }

  const handlePointerMove = (event: PointerEvent) => {
    if (!isDragging) return
    const now = performance.now()
    const deltaX = event.clientX - pointerX
    const deltaY = event.clientY - pointerY
    const elapsed = Math.max(8, now - lastMoveTime)

    const dAngle = deltaX * 0.012
    const dTilt = deltaY * 0.005

    targetAngle += dAngle
    targetTilt = Math.max(MIN_TILT, Math.min(MAX_TILT, targetTilt + dTilt))
    angle = targetAngle
    tilt = targetTilt

    velocityX = (dAngle / elapsed) * 14
    velocityY = (dTilt / elapsed) * 10

    pointerX = event.clientX
    pointerY = event.clientY
    lastMoveTime = now
    schedule()
  }

  const handlePointerEnd = () => {
    isDragging = false
    schedule()
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      targetAngle -= 0.22
      schedule()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      targetAngle += 0.22
      schedule()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      targetTilt = Math.max(MIN_TILT, targetTilt - 0.08)
      schedule()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      targetTilt = Math.min(MAX_TILT, targetTilt + 0.08)
      schedule()
    } else if (event.key === 'r' || event.key === 'R') {
      reset()
    } else if (event.key === ' ') {
      event.preventDefault()
      toggle()
    }
  }

  const handleVisibilityChange = () => {
    isPageVisible = !document.hidden
    if (isPageVisible) {
      schedule()
    } else if (frameId) {
      window.cancelAnimationFrame(frameId)
      frameId = 0
    }
  }

  const handleMotionChange = () => {
    if (reducedMotion.matches) {
      draw(0, 0)
    } else {
      schedule()
    }
  }

  canvas.addEventListener('pointerdown', handlePointerDown)
  canvas.addEventListener('pointermove', handlePointerMove)
  canvas.addEventListener('pointerup', handlePointerEnd)
  canvas.addEventListener('pointercancel', handlePointerEnd)
  canvas.addEventListener('lostpointercapture', handlePointerEnd)
  canvas.addEventListener('keydown', handleKeyDown)
  document.addEventListener('visibilitychange', handleVisibilityChange)
  reducedMotion.addEventListener('change', handleMotionChange)

  const resizeObserver = new ResizeObserver(() => schedule())
  resizeObserver.observe(canvas)

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      isVisible = Boolean(entry?.isIntersecting)
      if (isVisible) {
        schedule()
      } else if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    },
    { threshold: 0.05 },
  )
  intersectionObserver.observe(canvas)

  draw(0, 0)
  schedule()

  return {
    toggle,
    reset,
    dispose() {
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.cancelAnimationFrame(frameId)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerEnd)
      canvas.removeEventListener('pointercancel', handlePointerEnd)
      canvas.removeEventListener('lostpointercapture', handlePointerEnd)
      canvas.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      reducedMotion.removeEventListener('change', handleMotionChange)
    },
  }
}
