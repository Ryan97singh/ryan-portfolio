import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { contact, projects, services, stack, stats, steps, type Project } from '../content'
import { Laptop, Phone } from './Devices'
import { HeroShowcase } from './HeroShowcase'
import { Counter, Icon, Magnetic, Reveal, SectionTitle } from './ui'

const WRAP = 'mx-auto w-full max-w-6xl px-5 sm:px-8'

export function Nav() {
  const { scrollY } = useScroll()
  const bg = useTransform(scrollY, [0, 80], ['rgba(7,7,12,0)', 'rgba(7,7,12,0.75)'])
  return (
    <motion.header style={{ backgroundColor: bg }} className="fixed inset-x-0 top-0 z-50 backdrop-blur-md">
      <div className={`${WRAP} flex h-16 items-center justify-between`}>
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-semibold text-white">
          <img src="/favicon.svg" alt="" className="h-8 w-8" />
          Ryan Singh
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#work" className="hover:text-white">Work</a>
          <a href="#process" className="hover:text-white">Process</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
        <a href="#contact" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:bg-cyan-200">Get a quote</a>
      </div>
    </motion.header>
  )
}

const WORDS = ['web apps', 'mobile apps', 'AI products']

export function Hero() {
  const reduce = useReducedMotion()
  const [w, setW] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setW((n) => (n + 1) % WORDS.length), 2300)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <section id="top" className="relative overflow-hidden pb-28 pt-24 sm:pt-36">
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className={`${WRAP} grid items-center gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-10`}>
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for freelance projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[3.6rem] xl:text-[4.1rem]"
          >
            I build
            <br />
            <span className="relative inline-grid overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={WORDS[w]}
                  className="grad-text col-start-1 row-start-1 whitespace-nowrap pb-1"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  {WORDS[w]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />people love<br />to use.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Freelance full-stack developer with 7+ years of experience. I design, build and launch
            web apps, iOS &amp; Android apps and AI features, from first idea to app store.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic href="#contact">Get a free quote →</Magnetic>
            <Magnetic href={contact.whatsapp} target="_blank" variant="ghost">
              <WhatsAppIcon /> WhatsApp me
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
            className="mt-8 hidden items-center gap-5 text-sm text-muted sm:flex"
          >
            <span><b className="text-white">4</b> live products</span>
            <span className="h-4 w-px bg-line" />
            <span>Web · iOS · Android</span>
          </motion.div>
        </div>

        <div className="pt-2 sm:pt-10 lg:pt-0">
          <HeroShowcase />
        </div>
      </div>
    </section>
  )
}

export function Marquee() {
  const row = [...stack, ...stack]
  return (
    <div className="relative overflow-hidden border-y border-line bg-panel/60 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-lg text-slate-400">
            {s}<span className="text-violet">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className={`${WRAP} py-28`}>
      <SectionTitle kicker="What I do" title={<>Everything you need to <span className="grad-text">launch</span>.</>} sub="One developer for the whole product: design, front end, back end, mobile and AI. No hand-offs between agencies." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <TiltCard>
              <div className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet/30 to-cyan/20 text-cyan-200">
                <Icon name={s.icon} />
              </div>
              <h3 className="font-display text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.blurb}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-300">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2"><span className="text-cyan-300">✓</span>{p}</li>
                ))}
              </ul>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function TiltCard({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  const [r, setR] = useState({ x: 0, y: 0 })
  return (
    <motion.div
      onMouseMove={(e) => {
        if (reduce) return
        const b = e.currentTarget.getBoundingClientRect()
        setR({ x: ((e.clientY - b.top) / b.height - 0.5) * -10, y: ((e.clientX - b.left) / b.width - 0.5) * 10 })
      }}
      onMouseLeave={() => setR({ x: 0, y: 0 })}
      animate={{ rotateX: r.x, rotateY: r.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 18 }}
      style={{ transformPerspective: 800 }}
      className="glass h-full rounded-2xl p-6 transition-colors hover:border-violet/40"
    >
      {children}
    </motion.div>
  )
}

export function Work() {
  return (
    <section id="work" className="relative overflow-hidden py-28">
      <div className={WRAP}>
        <SectionTitle kicker="Selected work" title={<>Real products. <span className="grad-text">Live</span> right now.</>} sub="Click any project to try it. Each one runs on desktop and on phones." />
        <div className="space-y-32">
          {projects.map((p, i) => <ProjectRow key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  )
}

function ProjectRow({ p, flip }: { p: Project; flip: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [90, -90])
  const laptopY = useTransform(scrollYProgress, [0, 1], [30, -30])
  const reduce = useReducedMotion()

  return (
    <div ref={ref} className={`grid items-center gap-12 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="group relative block pb-10 pr-[14%]" aria-label={`Open ${p.name}`}>
        <div className="absolute -inset-6 -z-10 rounded-[40px] opacity-30 blur-3xl transition-opacity group-hover:opacity-50" style={{ background: `radial-gradient(closest-side, ${p.accent}, transparent)` }} />
        <motion.div style={reduce ? undefined : { y: laptopY }}>
          <Laptop>
            <img src={`/shots/${p.slug}-web.jpg`} alt={`${p.name} on desktop`} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.03]" />
          </Laptop>
        </motion.div>
        <motion.div style={reduce ? undefined : { y: phoneY }} className="absolute bottom-0 right-0 w-[26%]">
          <Phone>
            <img src={`/shots/${p.slug}-mob.jpg`} alt={`${p.name} on mobile`} loading="lazy" className="h-full w-full object-cover object-top" />
          </Phone>
        </motion.div>
      </a>

      <Reveal>
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-full px-2.5 py-1 font-semibold text-ink" style={{ background: p.accent }}>{p.tag}</span>
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />Live
          </span>
        </div>
        <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">{p.name}</h3>
        <div className="mt-1 text-sm text-cyan-300/80">{p.role}</div>
        <p className="mt-4 text-base leading-relaxed text-muted">{p.summary}</p>
        <ul className="mt-5 grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
          {p.highlights.map((h) => <li key={h} className="glass rounded-lg px-3 py-2">{h}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="rounded-md border border-line px-2 py-1 text-xs text-slate-400">{s}</span>)}
        </div>
        <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-violet/60 underline-offset-4 hover:decoration-cyan">
          Visit {p.urlLabel} ↗
        </a>
      </Reveal>
    </div>
  )
}

export function Stats() {
  return (
    <section className="border-y border-line bg-panel/50">
      <div className={`${WRAP} grid grid-cols-2 gap-8 py-16 lg:grid-cols-4`}>
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="text-center">
            <div className="font-display text-5xl font-semibold text-white sm:text-6xl"><span className="grad-text"><Counter value={s.value} suffix={s.suffix} /></span></div>
            <div className="mt-2 text-sm text-muted">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  return (
    <section id="process" className={`${WRAP} py-28`}>
      <SectionTitle kicker="How we work" title={<>From idea to launch in <span className="grad-text">4 steps</span>.</>} sub="Clear scope, weekly demos and a live preview link the whole way through, so you always know where your project stands." />
      <div ref={ref} className="relative ml-3 sm:ml-6">
        <div className="absolute bottom-0 left-0 top-0 w-px bg-line" />
        <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-violet to-cyan" />
        <div className="space-y-14">
          {steps.map((s, i) => (
            <Reveal key={s.title} className="relative pl-10 sm:pl-14">
              <div className="absolute -left-[15px] top-0 grid h-8 w-8 place-items-center rounded-full border border-violet/50 bg-ink font-display text-sm font-semibold text-cyan-200">{i + 1}</div>
              <h3 className="font-display text-2xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 max-w-xl text-muted">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

const TYPES = ['Web app', 'Mobile app', 'Web + mobile', 'AI feature', 'Website / landing page', 'Not sure yet']
const BUDGETS = ['Let\'s discuss', 'Under $1,000', '$1,000 – $3,000', '$3,000 – $8,000', '$8,000+']

export function Contact() {
  const [sent, setSent] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `Project enquiry: ${f.get('type')}`
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      `Project type: ${f.get('type')}`,
      `Budget: ${f.get('budget')}`,
      '',
      String(f.get('message') ?? ''),
    ].join('\n')
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const field = 'w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-violet'
  return (
    <section id="contact" className="relative overflow-hidden py-28">
      <div className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,#8b5cf622,transparent)]" />
      <div className={`${WRAP} grid gap-14 lg:grid-cols-[1fr_1.1fr]`}>
        <div>
          <SectionTitle kicker="Get a quote" title={<>Let's build your <span className="grad-text">app</span>.</>} sub="Tell me about your idea. I reply within 24 hours with questions, a rough timeline and a quote. The first call is free." />
          <Reveal className="space-y-3">
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-emerald-400/50">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500 text-white"><WhatsAppIcon /></span>
              <span><span className="block font-semibold text-white">WhatsApp</span><span className="text-sm text-muted">{contact.phone} · fastest reply</span></span>
            </a>
            <a href={`mailto:${contact.email}`} className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-violet/50">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet text-white">@</span>
              <span><span className="block font-semibold text-white">Email</span><span className="text-sm text-muted">{contact.email}</span></span>
            </a>
            <a href={`tel:${contact.phoneRaw}`} className="glass flex items-center gap-4 rounded-2xl p-4 transition hover:border-cyan/50">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan-500 text-ink">☎</span>
              <span><span className="block font-semibold text-white">Call</span><span className="text-sm text-muted">{contact.phone} · {contact.location}</span></span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={submit} className="glass space-y-4 rounded-3xl p-6 sm:p-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-xs text-muted">Your name</span><input name="name" required className={field} placeholder="Jane Doe" /></label>
              <label className="block"><span className="mb-1.5 block text-xs text-muted">Email</span><input name="email" type="email" required className={field} placeholder="jane@company.com" /></label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="mb-1.5 block text-xs text-muted">What do you need?</span>
                <select name="type" className={field}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
              <label className="block"><span className="mb-1.5 block text-xs text-muted">Budget</span>
                <select name="budget" className={field}>{BUDGETS.map((t) => <option key={t}>{t}</option>)}</select></label>
            </div>
            <label className="block"><span className="mb-1.5 block text-xs text-muted">Tell me about your project</span>
              <textarea name="message" required rows={5} className={field} placeholder="What should the app do, who is it for, and when do you want to launch?" /></label>
            <button type="submit" className="w-full rounded-full bg-gradient-to-r from-violet to-cyan py-3.5 text-sm font-semibold text-ink transition hover:opacity-90">
              Send enquiry →
            </button>
            <p className="text-center text-xs text-muted" aria-live="polite">
              {sent ? 'Your email app should open with the message ready. If it didn\'t, email me directly or use WhatsApp.' : 'Opens your email app with the message filled in.'}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${WRAP} flex flex-col items-center justify-between gap-5 py-10 text-sm text-muted sm:flex-row`}>
        <div className="flex items-center gap-2.5"><img src="/favicon.svg" alt="" className="h-7 w-7" /> © {new Date().getFullYear()} Ryan Singh · Web &amp; Mobile Apps</div>
        <div className="flex items-center gap-5">
          <a href="/Ryan-Singh-Portfolio.pdf" download className="rounded-full border border-line px-4 py-2 text-white transition hover:border-violet">Download portfolio PDF ↓</a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-white">WhatsApp</a>
          <a href={`mailto:${contact.email}`} className="hover:text-white">Email</a>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  )
}
