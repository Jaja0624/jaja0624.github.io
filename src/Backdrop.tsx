import { useEffect, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

const blobs = [
  { className: 'blob one', x: [0, 180, -60, 0], y: [0, 90, 200, 0], duration: 22 },
  { className: 'blob two', x: [0, -220, -80, 0], y: [0, 160, -70, 0], duration: 27 },
  { className: 'blob three', x: [0, 140, -160, 0], y: [0, -180, -40, 0], duration: 31 },
]

export function Backdrop() {
  const reduced = useReducedMotion()
  const [active, setActive] = useState(false)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const glowX = useSpring(x, { stiffness: 120, damping: 22 })
  const glowY = useSpring(y, { stiffness: 120, damping: 22 })
  const ringX = useSpring(x, { stiffness: 450, damping: 32 })
  const ringY = useSpring(y, { stiffness: 450, damping: 32 })
  const mask = useMotionTemplate`radial-gradient(260px circle at ${glowX}px ${glowY}px, black, transparent)`

  useEffect(() => {
    if (reduced) return
    let seen = false
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      x.set(e.clientX)
      y.set(e.clientY)
      // Start where the pointer is, so nothing flies in from the corner.
      if (!seen) {
        seen = true
        ;[glowX, ringX].forEach((s) => s.jump(e.clientX))
        ;[glowY, ringY].forEach((s) => s.jump(e.clientY))
      }
      setActive(true)
    }
    const leave = () => setActive(false)
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leave)
    }
  }, [reduced, x, y, glowX, glowY, ringX, ringY])

  return (
    <div aria-hidden="true">
      <div className="backdrop">
        {blobs.map((b) => (
          <motion.div
            key={b.className}
            className={b.className}
            animate={reduced ? undefined : { x: b.x, y: b.y, scale: [1, 1.25, 0.9, 1] }}
            transition={{ duration: b.duration, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
        {active && !reduced && <motion.div className="dots" style={{ maskImage: mask, WebkitMaskImage: mask }} />}
      </div>
      {active && !reduced && <motion.div className="ring" style={{ x: ringX, y: ringY }} />}
    </div>
  )
}
