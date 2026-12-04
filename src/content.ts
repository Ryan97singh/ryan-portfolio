export const SITE_URL = 'https://ryan-singh-dev.vercel.app'

export const contact = {
  name: 'Ryan Singh',
  email: 'ryan97singh@gmail.com',
  phone: '+91 70589 67261',
  phoneRaw: '+917058967261',
  whatsapp: 'https://wa.me/917058967261?text=' +
    encodeURIComponent('Hi Ryan, I saw your portfolio and would like a quote for an app.'),
  location: 'Noida, India · working with clients worldwide',
}

export const stack = [
  'React', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Node.js', 'Python · FastAPI',
  'PostgreSQL', 'Tailwind CSS', 'OpenAI · Claude · Gemini', 'AI agents & RAG', 'Vercel · AWS · Docker',
]

export type Service = { title: string; blurb: string; points: string[]; icon: 'web' | 'mobile' | 'ai' | 'rocket' }

export const services: Service[] = [
  {
    icon: 'web',
    title: 'Web apps & SaaS',
    blurb: 'Dashboards, portals, booking systems and SaaS products that are fast, secure and easy to use.',
    points: ['Next.js / React front end', 'APIs, auth & payments', 'Admin panels & dashboards'],
  },
  {
    icon: 'mobile',
    title: 'Mobile apps',
    blurb: 'iOS and Android apps from one React Native codebase, so you launch on both stores sooner.',
    points: ['React Native + Expo', 'Push notifications', 'App Store & Play Store release'],
  },
  {
    icon: 'ai',
    title: 'AI features',
    blurb: 'Chatbots that answer from your own documents, AI agents and automations that save hours.',
    points: ['Chat on your data (RAG)', 'AI agents & workflows', 'OpenAI, Claude, Gemini'],
  },
  {
    icon: 'rocket',
    title: 'MVP in weeks',
    blurb: 'Have an idea? I turn it into a working product you can show users and investors.',
    points: ['Scope to a clear plan', 'Weekly demos', 'Launch + support'],
  },
]

export type Project = {
  slug: string
  name: string
  tag: string
  role: string
  summary: string
  highlights: string[]
  stack: string[]
  url: string
  urlLabel: string
  accent: string
}

export const projects: Project[] = [
  {
    slug: 'fitness',
    name: 'Fitness Coaching CRM',
    tag: 'Web app · Client portal',
    role: 'Designed & built end to end',
    summary: 'A complete platform for an online fitness coach: marketing site, client portal, check-ins and progress tracking, with messaging over WhatsApp and Instagram.',
    highlights: ['Coach & client logins', 'Progress & adherence tracking', 'WhatsApp + Instagram DMs'],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Drizzle'],
    url: 'https://fitness-coaching-crm.vercel.app',
    urlLabel: 'fitness-coaching-crm.vercel.app',
    accent: '#f97316',
  },
  {
    slug: 'helpdesk',
    name: 'HelpdeskIQ',
    tag: 'AI web app · Responsive',
    role: 'Designed & built end to end',
    summary: 'An AI helpdesk: employees ask questions and get answers from company policies with sources; new tickets are categorised and prioritised by AI in seconds.',
    highlights: ['AI chat with cited sources', 'AI ticket triage', 'Works on phone & desktop'],
    stack: ['React', 'FastAPI', 'PostgreSQL', 'LLMs'],
    url: 'https://helpdesk-iq.vercel.app',
    urlLabel: 'helpdesk-iq.vercel.app',
    accent: '#6366f1',
  },
  {
    slug: 'reviewdale',
    name: 'ReviewDale',
    tag: 'Web + mobile app · AI',
    role: 'Senior Product Engineer',
    summary: 'An AI shopping advisor. I led the move of the web app to Next.js for speed and SEO, and shipped the company\'s first mobile app with React Native.',
    highlights: ['Next.js migration', 'First React Native app', 'AI review analysis'],
    stack: ['Next.js', 'React Native', 'Expo', 'FastAPI'],
    url: 'https://www.reviewdale.com',
    urlLabel: 'reviewdale.com',
    accent: '#0ea5e9',
  },
  {
    slug: 'hirekulam',
    name: 'Hirekulam',
    tag: 'Platform · Founder',
    role: 'Founder & product engineer',
    summary: 'A career platform connecting universities, employers and students, with AI course recommendations, interview prep, quizzes and certificates. 100+ registered users.',
    highlights: ['Taken from idea to production', 'AI recommendations', '100+ users'],
    stack: ['React', 'Node.js', 'AI'],
    url: 'https://www.hirekulam.com',
    urlLabel: 'hirekulam.com',
    accent: '#a3e635',
  },
]

export const stats = [
  { value: 7, suffix: '+', label: 'years building software' },
  { value: 15, suffix: '+', label: 'production releases' },
  { value: 4, suffix: '', label: 'live products to try' },
  { value: 3, suffix: '', label: 'platforms: web, iOS, Android' },
]

export const steps = [
  { title: 'Discover', text: 'A free call to understand your goal, users and budget. You get a clear scope and timeline.' },
  { title: 'Design', text: 'Screens and flows you can click through before any code is written.' },
  { title: 'Build', text: 'Short sprints with a live preview link and a demo every week.' },
  { title: 'Launch & support', text: 'Deploy to web and app stores, then fixes and new features as you grow.' },
]
