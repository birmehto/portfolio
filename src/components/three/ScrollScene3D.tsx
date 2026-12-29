import { useEffect, useRef } from 'react'
import * as THREE from 'three'

interface ScrollScene3DProps {
  theme: 'dark' | 'light'
  accent: string
  active: boolean
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPulse;
  uniform float uScroll;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;
  varying vec3 vObjPos;

  void main() {
    vec3 p = position;
    vec3 n = normalize(normal);

    // Subtle organic breathing ripple traveling along the twisted ribbon
    float flow = sin(p.x * 2.6 + p.y * 2.2 - uTime * 1.4) * 0.032;
    float twist = cos(p.z * 3.1 + uTime * 1.1) * 0.022;

    // Click shockwave pulse expanding outward through the sculpture
    float r = length(p);
    float waveFront = uPulse * 2.8;
    float d = (r - waveFront) * 4.5;
    float pulseEnv = exp(-d * d) * (1.0 - smoothstep(0.15, 1.0, uPulse)) * step(0.001, uPulse);
    float pulseDisp = pulseEnv * sin((r - waveFront) * 14.0) * 0.14;

    float totalDisp = flow + twist + pulseDisp + uScroll * 0.03 * sin(p.y * 4.0);
    vec3 displaced = p + n * totalDisp;

    vWave = pulseEnv;
    vObjPos = p;
    vNormal = normalize(normalMatrix * n);

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uLightMode;
  uniform vec2 uMouse;
  uniform vec3 uAccent;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vWave;
  varying vec3 vObjPos;

  vec3 aces(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
  }

  float softbox(vec3 r, vec3 dir, float width, float sharp) {
    float s = smoothstep(1.0 - width, 1.0, dot(normalize(r), normalize(dir)));
    return pow(max(s, 0.0001), sharp);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    vec3 R = reflect(-V, N);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(max(1.0 - ndv, 0.0001), 2.6);
    float rimWide = pow(max(1.0 - ndv, 0.0001), 1.45);

    // Real studio softbox reflections moving across the liquid chrome ribbon
    float sb1 = softbox(R, vec3(0.35 + uMouse.x * 0.4, 0.85 + uMouse.y * 0.3, 0.42), 0.46, 2.8);
    float sb2 = softbox(R, vec3(-0.85, 0.15, 0.55), 0.5, 2.4);
    float sb3 = softbox(R, vec3(0.75, -0.65, 0.35), 0.55, 2.2);

    vec3 L = normalize(vec3(1.2 + uMouse.x * 0.5, 1.3 + uMouse.y * 0.4, 1.4));
    float spec = pow(max(dot(reflect(-L, N), V), 0.0001), 90.0);

    // Flowing iridescent contour sheen locked to object coordinates
    float sheen = 0.5 + 0.5 * sin(vObjPos.x * 2.2 - vObjPos.y * 1.8 + uTime * 0.8);

    // Dark brushed liquid obsidian + live accent Fresnel
    vec3 dark = vec3(0.025, 0.026, 0.032);
    dark += vec3(0.14, 0.15, 0.18) * rimWide;
    dark += vec3(0.92, 0.94, 0.98) * (sb1 * 0.78 + spec * 1.35);
    dark += vec3(0.42, 0.52, 0.72) * (sb2 * 0.48 + sb3 * 0.35);
    dark += mix(uAccent, vec3(1.0), sheen * 0.35) * fresnel * 1.45;
    dark += uAccent * vWave * 1.5;

    // Light brushed titanium & graphite sculpture with crisp contrast on warm paper
    vec3 light = vec3(0.32, 0.34, 0.38);
    light += vec3(0.24, 0.25, 0.28) * rimWide;
    light += vec3(0.96, 0.96, 0.94) * (sb1 * 0.85 + spec * 1.15);
    light += vec3(0.45, 0.48, 0.54) * (sb2 * 0.45 + sb3 * 0.32);
    light = mix(light, vec3(0.08, 0.08, 0.1), fresnel * 0.55);
    light = mix(light, uAccent * 0.72, vWave * 0.9);

    vec3 col = mix(dark, light, uLightMode);
    col = aces(col * 1.05);
    col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));

    gl_FragColor = vec4(col, 1.0);
  }
`

export function ScrollScene3D({ theme, accent, active }: ScrollScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const themeRef = useRef(theme)
  const accentRef = useRef(accent)
  const activeRef = useRef(active)
  const wakeRef = useRef<(() => void) | null>(null)
  themeRef.current = theme
  accentRef.current = accent
  activeRef.current = active

  useEffect(() => {
    wakeRef.current?.()
  }, [active, theme, accent])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 80)
    camera.position.set(0, 0, 6.2)

    const group = new THREE.Group()
    scene.add(group)

    // Primary hero sculpture: silky twisted torus-knot ribbon
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.34, 240, 48, 2, 3)
    const uniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uScroll: { value: 0 },
      uLightMode: { value: themeRef.current === 'light' ? 1 : 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uAccent: { value: new THREE.Color(accentRef.current) },
    }
    const knotMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    })
    const knot = new THREE.Mesh(knotGeo, knotMat)
    group.add(knot)

    // Orbiting precision gyro rings around the sculpture
    const ringGeoA = new THREE.TorusGeometry(2.15, 0.012, 12, 140)
    const ringMatA = new THREE.MeshBasicMaterial({
      color: new THREE.Color(accentRef.current),
      transparent: true,
      opacity: 0.48,
    })
    const ringA = new THREE.Mesh(ringGeoA, ringMatA)
    ringA.rotation.x = Math.PI * 0.42
    group.add(ringA)

    const ringGeoB = new THREE.TorusGeometry(2.58, 0.008, 10, 140)
    const ringMatB = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'light' ? 0x141413 : 0xffffff,
      transparent: true,
      opacity: 0.22,
    })
    const ringB = new THREE.Mesh(ringGeoB, ringMatB)
    ringB.rotation.x = -Math.PI * 0.34
    ringB.rotation.y = Math.PI * 0.22
    group.add(ringB)

    // 3D Parallax Particle Field flying past camera on scroll
    const count = 240
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 2.6 + Math.random() * 5.8
      positions[i * 3] = Math.cos(a) * r
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9.5
      positions[i * 3 + 2] = Math.sin(a) * r - 1.5
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const pMat = new THREE.PointsMaterial({
      color: new THREE.Color(accentRef.current),
      size: 0.032,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    })
    const particles = new THREE.Points(pGeo, pMat)
    scene.add(particles)

    const resize = () => {
      const w = Math.max(1, window.innerWidth)
      const h = Math.max(1, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()

    // Scroll choreography stops: [progress, x, y, scale, rotX, rotY, z]
    // Framed cleanly right of the hero text so copy stays 100% crisp and unclipped
    const stops: readonly [number, number, number, number, number, number, number][] = [
      [0.0, 2.75, 0.1, 0.62, 0.24, 0.0, 6.7],
      [0.34, 2.95, 0.16, 0.54, 0.85, 2.1, 6.9],
      [0.68, -2.75, -0.05, 0.58, -0.38, 4.3, 7.0],
      [1.0, 0.0, -0.05, 0.6, 0.28, 6.28, 6.8],
    ]

    const sample = (t: number) => {
      for (let i = 0; i < stops.length - 1; i++) {
        const a = stops[i]
        const b = stops[i + 1]
        if (t >= a[0] && t <= b[0]) {
          const u = (t - a[0]) / Math.max(0.0001, b[0] - a[0])
          const s = u * u * (3 - 2 * u)
          return {
            x: a[1] + (b[1] - a[1]) * s,
            y: a[2] + (b[2] - a[2]) * s,
            scale: a[3] + (b[3] - a[3]) * s,
            rx: a[4] + (b[4] - a[4]) * s,
            ry: a[5] + (b[5] - a[5]) * s,
            cz: a[6] + (b[6] - a[6]) * s,
          }
        }
      }
      const l = stops[stops.length - 1]
      return { x: l[1], y: l[2], scale: l[3], rx: l[4], ry: l[5], cz: l[6] }
    }

    let tx = 0
    let ty = 0
    let mx = 0
    let my = 0
    let smoothScroll = 0
    let pulse = 0
    let spinBoost = 0
    let elapsed = 0
    let lastTime = 0
    let frameId = 0
    let hidden = document.hidden

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2
      ty = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2
    }

    const onPulse = (e: PointerEvent) => {
      if ((e.target as HTMLElement | null)?.closest('a, button, input, textarea, .tcard, .scard, .drawer, .cmd-box')) {
        return
      }
      pulse = 0.002
      spinBoost = 0.14
      if (!frameId) frameId = requestAnimationFrame(tick)
    }

    const onVisibility = () => {
      hidden = document.hidden
      if (!hidden && !frameId && !reducedMotion) frameId = requestAnimationFrame(tick)
    }

    const tick = (now: number) => {
      frameId = 0
      if (hidden) return
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016
      lastTime = now
      if (!reducedMotion) elapsed += dt

      mx += (tx - mx) * 0.06
      my += (ty - my) * 0.06

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const targetScroll = activeRef.current ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
      smoothScroll += (targetScroll - smoothScroll) * 0.075

      if (pulse > 0) {
        pulse = Math.min(1, pulse + dt * 0.85)
        if (pulse >= 1) pulse = 0
      }
      spinBoost *= 0.94

      const targetLight = themeRef.current === 'light' ? 1 : 0
      uniforms.uTime.value = elapsed
      uniforms.uPulse.value = pulse
      uniforms.uScroll.value = smoothScroll
      uniforms.uLightMode.value += (targetLight - uniforms.uLightMode.value) * 0.1
      uniforms.uMouse.value.set(mx, my)
      uniforms.uAccent.value.set(accentRef.current)

      ringMatA.color.set(themeRef.current === 'light' ? '#141413' : accentRef.current)
      ringMatA.opacity = themeRef.current === 'light' ? 0.34 : 0.52
      ringMatB.color.setHex(themeRef.current === 'light' ? 0x141413 : 0xffffff)
      ringMatB.opacity = themeRef.current === 'light' ? 0.18 : 0.22
      pMat.color.set(themeRef.current === 'light' ? '#141413' : accentRef.current)
      pMat.opacity = activeRef.current ? (themeRef.current === 'light' ? 0.24 : 0.5) : 0.12

      const desktop = window.innerWidth > 900
      const pose = sample(smoothScroll)
      const goalX = activeRef.current ? (desktop ? pose.x : 0) : desktop ? 3.2 : 0
      const goalY = activeRef.current ? (desktop ? pose.y : 0.72) : 0.55
      const goalScale = activeRef.current ? (desktop ? pose.scale : 0.44) : 0.36

      // Keep knot subtle on mobile and when scrolled behind dense sections
      const baseOpacity = desktop ? 1.0 : 0.42
      const scrollDim = activeRef.current ? baseOpacity * (1.0 - smoothScroll * 0.25) : 0.28
      container.style.opacity = `${scrollDim.toFixed(3)}`

      group.position.x += (goalX - group.position.x) * 0.07
      group.position.y += (goalY - group.position.y) * 0.07
      group.scale.setScalar(group.scale.x + (goalScale - group.scale.x) * 0.07)

      knot.rotation.x = pose.rx + my * 0.26
      knot.rotation.y += dt * 0.22 + spinBoost
      knot.rotation.z = pose.ry * 0.18 + mx * 0.2

      ringA.rotation.z = elapsed * 0.38 + smoothScroll * 2.5
      ringB.rotation.z = -elapsed * 0.24 - smoothScroll * 1.8

      particles.position.y = smoothScroll * 3.8
      particles.rotation.y = elapsed * 0.04 + mx * 0.12

      camera.position.z += (pose.cz - camera.position.z) * 0.06
      renderer.render(scene, camera)

      // Pause loop on /projects once dimmed into background to save battery
      const settledInactive =
        !activeRef.current &&
        Math.abs(goalX - group.position.x) < 0.02 &&
        Math.abs(goalScale - group.scale.x) < 0.01 &&
        Math.abs(targetLight - uniforms.uLightMode.value) < 0.01 &&
        pulse === 0

      if ((!reducedMotion && !settledInactive) || pulse > 0) {
        frameId = requestAnimationFrame(tick)
      }
    }

    wakeRef.current = () => {
      if (!hidden && !frameId) {
        lastTime = 0
        frameId = requestAnimationFrame(tick)
      }
    }

    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onPulse)
    document.addEventListener('visibilitychange', onVisibility)
    frameId = requestAnimationFrame(tick)

    return () => {
      wakeRef.current = null
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onPulse)
      document.removeEventListener('visibilitychange', onVisibility)
      knotGeo.dispose()
      knotMat.dispose()
      ringGeoA.dispose()
      ringMatA.dispose()
      ringGeoB.dispose()
      ringMatB.dispose()
      pGeo.dispose()
      pMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement)
    }
  }, [])

  return <div ref={containerRef} className="scene-3d" aria-hidden="true" />
}
