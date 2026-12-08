import React, { useEffect, useRef } from 'react'

export function AnimatedTetrahedron() {
  const canvasRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const chars = '░▒▓█▀▄▌▐│─┤├┴┬╭╮╰╯'
    let time = 0

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const vertices = [
      { x: 0, y: 1, z: 0 },
      { x: -0.943, y: -0.333, z: -0.5 },
      { x: 0.943, y: -0.333, z: -0.5 },
      { x: 0, y: -0.333, z: 1 },
    ]

    const edges = [
      [0, 1],
      [0, 2],
      [0, 3],
      [1, 2],
      [2, 3],
      [3, 1],
    ]

    const faces = [
      [0, 1, 2],
      [0, 2, 3],
      [0, 3, 1],
      [1, 3, 2],
    ]

    const rotateY = (p, a) => ({
      x: p.x * Math.cos(a) - p.z * Math.sin(a),
      y: p.y,
      z: p.x * Math.sin(a) + p.z * Math.cos(a),
    })

    const rotateX = (p, a) => ({
      x: p.x,
      y: p.y * Math.cos(a) - p.z * Math.sin(a),
      z: p.y * Math.sin(a) + p.z * Math.cos(a),
    })

    const rotateZ = (p, a) => ({
      x: p.x * Math.cos(a) - p.y * Math.sin(a),
      y: p.x * Math.sin(a) + p.y * Math.cos(a),
      z: p.z,
    })

    const render = () => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)

      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const scale = Math.min(rect.width, rect.height) * 0.65

      ctx.font = '16px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const points = []

      edges.forEach(([i, j]) => {
        const v1 = vertices[i]
        const v2 = vertices[j]

        for (let t = 0; t <= 1; t += 0.05) {
          let p = {
            x: v1.x + (v2.x - v1.x) * t,
            y: v1.y + (v2.y - v1.y) * t,
            z: v1.z + (v2.z - v1.z) * t,
          }
          p = rotateY(p, time * 0.4)
          p = rotateX(p, time * 0.3)
          p = rotateZ(p, time * 0.2)

          const depth = (p.z + 1.5) / 3
          const charIndex = Math.max(0, Math.min(Math.floor(depth * (chars.length - 1)), chars.length - 1))

          points.push({
            x: centerX + p.x * scale,
            y: centerY - p.y * scale,
            z: p.z,
            isEdge: true,
            char: chars[charIndex],
          })
        }
      })

      faces.forEach(([i, j, k]) => {
        const v1 = vertices[i]
        const v2 = vertices[j]
        const v3 = vertices[k]

        for (let u = 0; u <= 1; u += 0.13) {
          for (let v = 0; v <= 1 - u; v += 0.13) {
            const w = 1 - u - v
            let p = {
              x: v1.x * u + v2.x * v + v3.x * w,
              y: v1.y * u + v2.y * v + v3.y * w,
              z: v1.z * u + v2.z * v + v3.z * w,
            }
            p = rotateY(p, time * 0.4)
            p = rotateX(p, time * 0.3)
            p = rotateZ(p, time * 0.2)

            const depth = (p.z + 1.5) / 3
            const charIndex = Math.max(0, Math.min(Math.floor(depth * (chars.length - 1)), chars.length - 1))

            points.push({
              x: centerX + p.x * scale,
              y: centerY - p.y * scale,
              z: p.z,
              isEdge: false,
              char: chars[charIndex],
            })
          }
        }
      })

      points.sort((a, b) => a.z - b.z)

      points.forEach((point) => {
        const alpha = Math.min(0.15 + (point.z + 1.5) * 0.25, 0.9)
        ctx.fillStyle = point.isEdge
          ? `rgba(226, 167, 111, ${alpha})`
          : `rgba(242, 237, 228, ${alpha * 0.45})`
        ctx.fillText(point.char, point.x, point.y)
      })

      time += 0.014
      frameRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return <canvas ref={canvasRef} className="w-full h-full block" />
}
