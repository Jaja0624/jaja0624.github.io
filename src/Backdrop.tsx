import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

const vertex = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }'

// A Julia set: repeat z = z² + c for every pixel and colour it by how long z takes to escape
const fragment = `
precision highp float;
uniform vec2 size;
uniform vec2 c;
void main() {
  vec2 z = (gl_FragCoord.xy - 0.5 * size) / min(size.x, size.y) * 2.2;
  if (size.y > size.x) z = z.yx;
  float n = 0.0;
  for (int i = 0; i < 120; i++) {
    z = vec2(z.x * z.x - z.y * z.y, 2.0 * z.x * z.y) + c;
    if (dot(z, z) > 64.0) break;
    n += 1.0;
  }
  float inside = step(119.5, n);
  if (inside < 0.5) n += 1.0 - log2(log2(dot(z, z)) / 2.0);
  float t = clamp(n / 55.0, 0.0, 1.0);
  vec3 colour = mix(vec3(0.44, 0.55, 1.0), vec3(0.72, 0.47, 1.0), smoothstep(0.15, 0.5, t));
  colour = mix(colour, vec3(0.25, 0.82, 0.79), smoothstep(0.5, 0.95, t));
  float alpha = mix(smoothstep(0.04, 0.7, t) * 0.3, 0.09, inside);
  gl_FragColor = vec4(colour * alpha, alpha);
}`

export function Backdrop() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl')
    if (!gl) return // no WebGL: the page just has a plain background

    const program = gl.createProgram()!
    for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return
    gl.useProgram(program)

    // One triangle that covers the whole screen
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const p = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(p)
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0)
    const size = gl.getUniformLocation(program, 'size')
    const c = gl.getUniformLocation(program, 'c')

    let time = 0
    const draw = () => {
      // c drifts in a small circle, so the shape slowly folds and unfolds
      const a = time / 7000
      gl.uniform2f(c, -0.79 + 0.025 * Math.cos(a), 0.155 + 0.025 * Math.sin(a))
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const resize = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(size, canvas.width, canvas.height)
      draw()
    }
    resize()
    window.addEventListener('resize', resize)

    let frame = 0
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick)
      if (now - time < 50) return // 20 frames a second is plenty for a slow drift
      time = now
      draw()
    }
    if (!reduced) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])

  return <canvas ref={ref} className="backdrop" aria-hidden="true" />
}
