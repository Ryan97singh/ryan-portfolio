import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { Laptop, Phone } from './Devices'

type DemoApp = {
  name: string
  accent: string
  soft: string
  kind: 'dashboard' | 'chat' | 'shop'
  code: string[]
}

const APPS: DemoApp[] = [
  {
    name: 'FitTrack',
    accent: '#8b5cf6',
    soft: '#ede9fe',
    kind: 'dashboard',
    code: ["const app = createApp('FitTrack')", 'app.web()      // Next.js', 'app.ios()      // React Native', 'app.android()  // React Native', 'deploy()       // live in minutes'],
  },
  {
    name: 'AskDocs AI',
    accent: '#06b6d4',
    soft: '#cffafe',
    kind: 'chat',
    code: ["const bot = createAgent('AskDocs')", 'bot.learn(yourDocs)   // RAG', 'bot.answer(question)  // with sources', 'app.web() + app.mobile()', 'deploy()'],
  },
  {
    name: 'ShopNow',
    accent: '#f97316',
    soft: '#ffedd5',
    kind: 'shop',
    code: ["const store = createApp('ShopNow')", 'store.catalog()   // products', 'store.checkout()  // payments', 'store.push()      // notifications', 'deploy()          // web + stores'],
  },
]

const CYCLE_MS = 7000

export function HeroShowcase() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % APPS.length), CYCLE_MS)
    return () => clearInterval(t)
  }, [reduce])
  const app = APPS[i]

  return (
    <div className="relative mx-auto w-full max-w-[640px] select-none" aria-hidden="true">
      {/* glow */}
      <motion.div
        className="absolute -inset-10 -z-10 rounded-full blur-3xl"
        animate={{ background: `radial-gradient(closest-side, ${app.accent}55, transparent)` }}
        transition={{ duration: 1.2 }}
      />

      <Laptop className="w-[88%]">
        <div className="absolute inset-0 [container-type:inline-size]">
          <AnimatePresence mode="wait">
            <WebScreen key={app.name} app={app} />
          </AnimatePresence>
        </div>
      </Laptop>

      <motion.div
        className="absolute -bottom-6 right-0 w-[27%]"
        initial={{ y: 40, opacity: 0, rotate: 6 }}
        animate={{ y: 0, opacity: 1, rotate: 0 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 120, damping: 14 }}
      >
        <motion.div animate={reduce ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
          <Phone>
            <div className="absolute inset-0 [container-type:inline-size]">
              <AnimatePresence mode="wait">
                <MobileScreen key={app.name} app={app} />
              </AnimatePresence>
            </div>
          </Phone>
        </motion.div>
      </motion.div>

      <CodeCard key={`code-${app.name}`} lines={app.code} />
      <Chips key={`chips-${app.name}`} accent={app.accent} />
    </div>
  )
}

/* ---------- Web screen ---------- */

const pop = (d: number) => ({
  initial: { opacity: 0, y: 8, scale: 0.92 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { delay: d, type: 'spring' as const, stiffness: 260, damping: 20 },
})

function WebScreen({ app }: { app: DemoApp }) {
  return (
    <motion.div
      className="flex h-full w-full bg-[#f8f8fb] text-[1.6cqw] text-slate-700"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(4px)' }}
      transition={{ duration: 0.35 }}
    >
      {/* sidebar */}
      <motion.div
        className="flex w-[20%] flex-col gap-[1.2cqw] border-r border-slate-200 bg-white p-[1.6cqw]"
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 24 }}
      >
        <div className="mb-[1cqw] flex items-center gap-[0.8cqw] font-semibold text-slate-900">
          <span className="inline-block h-[2.6cqw] w-[2.6cqw] rounded-[0.6cqw]" style={{ background: app.accent }} />
          {app.name}
        </div>
        {['Overview', 'Customers', 'Reports', 'Settings'].map((t, k) => (
          <motion.div key={t} {...pop(0.25 + k * 0.08)} className="rounded-[0.8cqw] px-[1cqw] py-[0.7cqw]" style={k === 0 ? { background: app.soft, color: app.accent } : undefined}>
            {t}
          </motion.div>
        ))}
      </motion.div>

      <div className="flex flex-1 flex-col gap-[1.6cqw] p-[2cqw]">
        <motion.div {...pop(0.2)} className="flex items-center justify-between">
          <div className="text-[2.2cqw] font-semibold text-slate-900">
            {app.kind === 'chat' ? 'Ask your documents' : app.kind === 'shop' ? 'Store overview' : 'Good morning, Coach'}
          </div>
          <div className="rounded-full px-[1.4cqw] py-[0.6cqw] text-white" style={{ background: app.accent }}>
            {app.kind === 'chat' ? 'New chat' : '+ New'}
          </div>
        </motion.div>

        {app.kind === 'chat' ? <WebChat app={app} /> : <WebDashboard app={app} />}
      </div>
    </motion.div>
  )
}

function WebDashboard({ app }: { app: DemoApp }) {
  const cards = app.kind === 'shop' ? [['Orders', '1,284'], ['Revenue', '₹4.2L'], ['Conversion', '3.8%']] : [['Clients', '128'], ['Check-ins', '96%'], ['Revenue', '₹2.1L']]
  const bars = [40, 65, 50, 80, 60, 92, 74]
  return (
    <>
      <div className="grid grid-cols-3 gap-[1.4cqw]">
        {cards.map(([k, v], n) => (
          <motion.div key={k} {...pop(0.45 + n * 0.12)} className="rounded-[1.2cqw] border border-slate-200 bg-white p-[1.4cqw]">
            <div className="text-slate-400">{k}</div>
            <div className="text-[2.6cqw] font-semibold text-slate-900">{v}</div>
          </motion.div>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-[1.4fr_1fr] gap-[1.4cqw]">
        <motion.div {...pop(0.85)} className="flex items-end gap-[1.2cqw] rounded-[1.2cqw] border border-slate-200 bg-white p-[1.6cqw]">
          {bars.map((h, n) => (
            <motion.div
              key={n}
              className="flex-1 rounded-t-[0.6cqw]"
              style={{ background: n === 5 ? app.accent : app.soft }}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 1 + n * 0.07, type: 'spring', stiffness: 140, damping: 16 }}
            />
          ))}
        </motion.div>
        <div className="flex flex-col gap-[1cqw]">
          {[0, 1, 2].map((n) => (
            <motion.div key={n} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.3 + n * 0.12 }} className="flex flex-1 items-center gap-[1cqw] rounded-[1cqw] border border-slate-200 bg-white px-[1.2cqw]">
              <span className="h-[2.4cqw] w-[2.4cqw] rounded-full" style={{ background: app.soft }} />
              <span className="h-[0.9cqw] flex-1 rounded bg-slate-200" />
              <span className="h-[0.9cqw] w-[20%] rounded" style={{ background: app.accent }} />
            </motion.div>
          ))}
        </div>
      </div>
    </>
  )
}

function WebChat({ app }: { app: DemoApp }) {
  const msgs: [boolean, string][] = [
    [true, 'How many leave days do I get this year?'],
    [false, 'You get 24 paid leave days, plus 8 sick days. [Leave Policy §2]'],
    [true, 'Can I carry unused days forward?'],
    [false, 'Yes, up to 10 days into next year. [Leave Policy §4]'],
  ]
  return (
    <div className="flex flex-1 flex-col gap-[1.2cqw] rounded-[1.2cqw] border border-slate-200 bg-white p-[1.8cqw]">
      {msgs.map(([me, t], n) => (
        <motion.div
          key={n}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + n * 0.55 }}
          className={`max-w-[70%] rounded-[1.4cqw] px-[1.6cqw] py-[1cqw] ${me ? 'self-end text-white' : 'self-start bg-slate-100'}`}
          style={me ? { background: app.accent } : undefined}
        >
          {t}
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- Mobile screen ---------- */

function MobileScreen({ app }: { app: DemoApp }) {
  return (
    <motion.div
      className="flex h-full w-full flex-col bg-[#f8f8fb] pt-[14cqw] text-[5.2cqw] text-slate-700"
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <motion.div {...pop(0.3)} className="px-[6cqw] text-[7cqw] font-semibold text-slate-900">
        {app.name}
      </motion.div>
      <div className="flex flex-1 flex-col gap-[4cqw] p-[6cqw]">
        {app.kind === 'chat' ? (
          <>
            {['Leave days?', '24 paid + 8 sick days.', 'Carry forward?', 'Up to 10 days.'].map((t, n) => (
              <motion.div key={n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 + n * 0.5 }}
                className={`max-w-[80%] rounded-[5cqw] px-[5cqw] py-[3cqw] ${n % 2 === 0 ? 'self-end text-white' : 'self-start bg-slate-200'}`}
                style={n % 2 === 0 ? { background: app.accent } : undefined}>
                {t}
              </motion.div>
            ))}
          </>
        ) : (
          <>
            <motion.div {...pop(0.5)} className="rounded-[6cqw] p-[6cqw] text-white" style={{ background: app.accent }}>
              <div className="opacity-80">{app.kind === 'shop' ? 'Today\'s sales' : 'This week'}</div>
              <div className="text-[10cqw] font-semibold">{app.kind === 'shop' ? '₹48,200' : '5 / 6 workouts'}</div>
            </motion.div>
            {[0, 1, 2, 3].map((n) => (
              <motion.div key={n} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 + n * 0.12 }}
                className="flex items-center gap-[4cqw] rounded-[4cqw] bg-white p-[4cqw] shadow-sm">
                <span className="h-[9cqw] w-[9cqw] rounded-[3cqw]" style={{ background: app.soft }} />
                <span className="h-[2.6cqw] flex-1 rounded bg-slate-200" />
              </motion.div>
            ))}
          </>
        )}
      </div>
      <motion.div initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 22 }}
        className="flex justify-around border-t border-slate-200 bg-white py-[4cqw]">
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className="h-[6cqw] w-[6cqw] rounded-full" style={{ background: n === 0 ? app.accent : '#e2e8f0' }} />
        ))}
      </motion.div>
    </motion.div>
  )
}

/* ---------- Typing code card ---------- */

function CodeCard({ lines }: { lines: string[] }) {
  const reduce = useReducedMotion()
  const full = lines.join('\n')
  const [n, setN] = useState(reduce ? full.length : 0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setN((c) => (c >= full.length ? c : c + 2)), 28)
    return () => clearInterval(t)
  }, [full, reduce])
  const shown = full.slice(0, n)
  return (
    <motion.div
      className="absolute -left-4 -top-12 z-10 hidden w-[54%] rounded-xl border border-white/10 bg-[#11111b]/95 p-3 font-mono text-[11px] leading-[1.55] text-slate-300 shadow-2xl sm:block md:-left-10"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-2 flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <pre className="caret whitespace-pre-wrap">{colorize(shown)}</pre>
    </motion.div>
  )
}

function colorize(s: string) {
  return s.split('\n').map((line, i) => {
    const [code, comment] = line.split('//')
    return (
      <span key={i}>
        <span className="text-violet-300">{code}</span>
        {comment !== undefined && <span className="text-cyan-300/80">//{comment}</span>}
        {'\n'}
      </span>
    )
  })
}

/* ---------- Status chips ---------- */

function Chips({ accent }: { accent: string }) {
  const items = ['Web app live', 'iOS build ready', 'Android build ready']
  return (
    <div className="pointer-events-none absolute -bottom-14 left-0 flex flex-wrap gap-2 sm:-bottom-10">
      {items.map((t, n) => (
        <motion.div
          key={t}
          className="glass flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-slate-200 sm:text-xs"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 2 + n * 0.45, type: 'spring', stiffness: 260, damping: 18 }}
        >
          <span className="grid h-4 w-4 place-items-center rounded-full text-[10px] text-white" style={{ background: accent }}>✓</span>
          {t}
        </motion.div>
      ))}
    </div>
  )
}
