import React, { useEffect, useRef } from 'react'
import createGlobe from 'cobe'

const MOVEMENT_DAMPING = 1400

const GLOBE_CONFIG = {
  devicePixelRatio: 2,
  phi: 0.4,
  theta: 0.25,
  dark: 1,
  diffuse: 0.45,
  mapSamples: 16000,
  mapBrightness: 2.2,
  baseColor: [0.18, 0.19, 0.23],
  markerColor: [226 / 255, 167 / 255, 111 / 255],
  glowColor: [0.28, 0.21, 0.14],
  arcColor: [226 / 255, 167 / 255, 111 / 255],
  arcWidth: 0.45,
  arcHeight: 0.28,
  markers: [
    { location: [-23.5505, -46.6333], size: 0.1 }, // São Paulo
    { location: [-22.9068, -43.1729], size: 0.07 }, // Rio de Janeiro
    { location: [38.7223, -9.1393], size: 0.07 }, // Lisboa
    { location: [40.7128, -74.006], size: 0.08 }, // New York
    { location: [51.5072, -0.1276], size: 0.06 }, // London
    { location: [40.4168, -3.7038], size: 0.06 }, // Madrid
    { location: [-34.6037, -58.3816], size: 0.06 }, // Buenos Aires
    { location: [19.4326, -99.1332], size: 0.07 }, // Cidade do México
    { location: [35.6762, 139.6503], size: 0.05 }, // Tokyo
  ],
  arcs: [
    { from: [-23.5505, -46.6333], to: [38.7223, -9.1393] },
    { from: [-23.5505, -46.6333], to: [40.7128, -74.006] },
    { from: [-23.5505, -46.6333], to: [-34.6037, -58.3816] },
    { from: [38.7223, -9.1393], to: [51.5072, -0.1276] },
  ],
}

export function Globe({ className = '', config = GLOBE_CONFIG }) {
  const phiRef = useRef(config.phi || 0)
  const widthRef = useRef(0)
  const canvasRef = useRef(null)
  const pointerInteracting = useRef(null)
  const rRef = useRef(0)

  const updatePointerInteraction = (value) => {
    pointerInteracting.current = value
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? 'grabbing' : 'grab'
    }
  }

  const updateMovement = (clientX) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current
      rRef.current = rRef.current + delta / MOVEMENT_DAMPING
      pointerInteracting.current = clientX
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let rafId = 0

    const onResize = () => {
      if (canvasRef.current) {
        widthRef.current = canvasRef.current.offsetWidth || 600
      }
    }

    window.addEventListener('resize', onResize)
    onResize()

    const globe = createGlobe(canvas, {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
    })

    const animate = () => {
      if (pointerInteracting.current === null) {
        phiRef.current += 0.004
      }
      globe.update({
        phi: phiRef.current + rRef.current,
        width: widthRef.current * 2,
        height: widthRef.current * 2,
      })
      rafId = requestAnimationFrame(animate)
    }

    rafId = requestAnimationFrame(animate)

    const timer = setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = '1'
      }
    }, 50)

    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(rafId)
      globe.destroy()
      window.removeEventListener('resize', onResize)
    }
  }, [config])

  return (
    <div
      className={`mx-auto aspect-square w-full max-w-[680px] ${className}`.trim()}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-700 [contain:layout_paint_size] cursor-grab"
        onPointerDown={(e) => updatePointerInteraction(e.clientX)}
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) => e.touches[0] && updateMovement(e.touches[0].clientX)}
      />
    </div>
  )
}
