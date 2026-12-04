import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react'

/** Fades and lifts its children into view once. */
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ kicker, title, sub }: { kicker: string; title: ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300/80">{kicker}</div>
      <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-lg text-muted">{sub}</p>}
    </Reveal>
  )
}

/** A link styled as a button that drifts toward the cursor. */
export function Magnetic({ children, href, variant = 'primary', className = '', target }: {
  children: ReactNode; href: string; variant?: 'primary' | 'ghost'; className?: string; target?: string
}) {
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 })
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 15 })
  function move(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * 0.3)
    y.set((e.clientY - r.top - r.height / 2) * 0.4)
  }
  const styles = variant === 'primary'
    ? 'bg-gradient-to-r from-violet to-cyan text-ink shadow-[0_10px_40px_-10px_rgba(139,92,246,0.8)]'
    : 'glass text-white hover:bg-white/10'
  return (
    <motion.a
      href={href}
      target={target}
      rel={target ? 'noopener noreferrer' : undefined}
      onMouseMove={move}
      onMouseLeave={() => { x.set(0); y.set(0) }}
      style={{ x, y }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold sm:px-6 sm:py-3.5 transition-colors ${styles} ${className}`}
    >
      {children}
    </motion.a>
  )
}

/** Counts up from 0 when scrolled into view. */
export function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, value, { duration: 1.6, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value, reduce])
  return <span ref={ref}>{n}{suffix}</span>
}

/** Soft gradient spotlight that follows the pointer on desktop. */
export function CursorGlow() {
  const x = useSpring(-500, { stiffness: 120, damping: 20 })
  const y = useSpring(-500, { stiffness: 120, damping: 20 })
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const on = (e: PointerEvent) => { x.set(e.clientX - 250); y.set(e.clientY - 250) }
    window.addEventListener('pointermove', on)
    return () => window.removeEventListener('pointermove', on)
  }, [x, y])
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[500px] w-[500px] rounded-full opacity-40 blur-3xl"
      style={{ x, y, background: 'radial-gradient(closest-side, #8b5cf640, transparent)' }}
    />
  )
}

export function Icon({ name }: { name: 'web' | 'mobile' | 'ai' | 'rocket' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
      {name === 'web' && <g {...common}><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4M3 8h18" /></g>}
      {name === 'mobile' && <g {...common}><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></g>}
      {name === 'ai' && <g {...common}><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" /></g>}
      {name === 'rocket' && <g {...common}><path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" /><path d="M9 15l-3-3c1-4 4.5-8.5 13-9-.5 8.5-5 12-9 13z" /><circle cx="15" cy="9" r="1.6" /></g>}
    </svg>
  )
}
