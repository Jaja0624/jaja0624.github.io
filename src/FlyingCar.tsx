import { useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const duration = 4.2
const delay = 1.8

// A little rocket car: flies in from the left edge, drifts along the top of the editor, boosts away
export function FlyingCar() {
  const reduced = useReducedMotion()
  const lane = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ screen: number; left: number; width: number } | null>(null)
  const [done, setDone] = useState(false)

  useLayoutEffect(() => {
    const box = lane.current?.parentElement?.getBoundingClientRect()
    if (box) setSize({ screen: document.documentElement.clientWidth, left: box.left, width: box.width })
  }, [])

  if (reduced || done) return null
  const at = (part: number) => size!.left + size!.width * part - 38
  const timing = (times: number[]) => ({ delay, duration, times, ease: 'easeInOut' as const })

  return (
    <div ref={lane} className="lane" aria-hidden="true" style={size ? { left: -size.left, width: size.screen } : undefined}>
      {size && (
        <motion.svg
          className="car"
          viewBox="0 0 120 46"
          initial={{ x: -110, y: -60 }}
          animate={{
            x: [-110, at(0.18), at(0.56), at(0.68), size.screen + 40],
            y: [-60, 0, 0, 0, -64],
            rotate: [-16, 0, -9, 3, -18],
          }}
          transition={timing([0, 0.32, 0.6, 0.72, 1])}
          onAnimationComplete={() => setDone(true)}
        >
          {/* boost flame while airborne */}
          <motion.g initial={{ opacity: 1 }} animate={{ opacity: [1, 1, 0, 0, 1, 1] }} transition={timing([0, 0.28, 0.34, 0.7, 0.76, 1])}>
            <path d="M24 28L0 32L24 36Z" fill="#ffb829" />
            <path d="M24 30L10 32L24 34Z" fill="#fff3c4" />
          </motion.g>
          {/* tyre smoke while drifting */}
          <motion.g fill="#9aa3b8" initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 0.55, 0.4, 0] }} transition={timing([0, 0.34, 0.45, 0.62, 0.74])}>
            <circle cx="30" cy="40" r="5" />
            <circle cx="19" cy="37" r="6.5" />
            <circle cx="7" cy="33" r="8" />
          </motion.g>
          <path d="M26 14h16l-3 4h-6l3 5h-6Z" fill="#172033" />
          <path d="M24 34l2-12 18-2 16-11 22 1 14 11 17 4 2 8-6 3H28Z" fill="#4d68e8" />
          <path d="M62 12l17 1 11 9H52Z" fill="#c4d9ff" />
          {[44, 96].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy="36" r="9" fill="#172033" />
              <circle cx={cx} cy="36" r="3.5" fill="#c4d9ff" />
            </g>
          ))}
        </motion.svg>
      )}
    </div>
  )
}
