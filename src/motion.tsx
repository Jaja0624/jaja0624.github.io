import type { PointerEvent, ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from 'motion/react'

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />
}

export function AnimatedName({ text }: { text: string }) {
  return (
    <h1 aria-label={text}>
      {text.split(' ').map((word, w) => (
        <span className="word" key={word} aria-hidden="true">
          {[...word].map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: '110%', rotate: 8 }}
              animate={{ y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22, delay: w * 0.25 + i * 0.04 }}
            >
              {letter}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

export function Tilt({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(x, { stiffness: 200, damping: 18 })
  const rotateY = useSpring(y, { stiffness: 200, damping: 18 })

  function move(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    x.set(-((e.clientY - box.top) / box.height - 0.5) * 10)
    y.set(((e.clientX - box.left) / box.width - 0.5) * 10)
  }
  function leave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div className="shot" onPointerMove={move} onPointerLeave={leave} style={{ rotateX, rotateY, transformPerspective: 800 }}>
      {children}
    </motion.div>
  )
}
