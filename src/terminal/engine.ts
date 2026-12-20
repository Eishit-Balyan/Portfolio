import { CONTACT_INFO as C } from '../data/contact'
import { PROJECTS } from '../data/projects'
import { EXPERIENCE } from '../data/experience'
import { ACHIEVEMENTS, CERTIFICATIONS, LEARNING_PATHS } from '../data/certifications'
import { RESUME_SKILLS, SECURITY_COVERED, SECURITY_TOOLBOX } from '../data/skills'
import { THEMES, type ThemeId } from '../store/themeStore'

export type Tone = 'dim' | 'accent' | 'warn' | 'err'
export interface Seg {
  text: string
  tone?: Tone
  href?: string
}
export type Line = Seg[]

export interface Ctx {
  openWindow: (id: string) => void
  setTheme: (t: ThemeId) => void
  history: string[]
}
export interface Result {
  lines: Line[]
  clear?: boolean
}

const t = (text: string, tone?: Tone): Seg => ({ text, tone })
const link = (text: string, href: string): Seg => ({ text, href })
const ln = (...segs: Seg[]): Line => segs
const blank: Line = [t('')]
const plain = (s: string): Line => [t(s)]
const out = (...lines: Line[]): Result => ({ lines })

/** Names usable with `open`, mapped to window ids. */
const WINDOW_NAMES: Record<string, string> = {
  overview: 'hero',
  about: 'portrait',
  portrait: 'portrait',
  stack: 'skills',
  skills: 'skills',
  projects: 'projects',
  history: 'experience',
  experience: 'experience',
  security: 'security',
  credentials: 'certifications',
  certs: 'certifications',
  terminal: 'terminal',
  contact: 'contact',
}

const FILES = ['about.txt', 'stack.txt', 'history.log', 'security.log', 'credentials.txt', 'contact.txt', 'resume.pdf']
const HIDDEN = ['.flag']

export const COMMANDS = [
  'help',
  'whoami',
  'about',
  'ls',
  'cat',
  'projects',
  'skills',
  'history',
  'security',
  'creds',
  'contact',
  'open',
  'resume',
  'github',
  'linkedin',
  'theme',
  'neofetch',
  'date',
  'echo',
  'pwd',
  'uname',
  'clear',
]

export const BANNER: Line[] = [
  ln(t('EB-OS terminal 1.0', 'accent')),
  ln(t("type 'help' for commands. hidden files exist if you look for them.", 'dim')),
]

function help(): Result {
  const rows: [string, string][] = [
    ['whoami', 'one-line intro'],
    ['about', 'a short bio'],
    ['ls [-a]', 'list files (try -a)'],
    ['cat <file>', 'read a file, e.g. cat about.txt'],
    ['projects', 'what I have built'],
    ['skills', 'languages and tools from my resume'],
    ['history', 'education and experience'],
    ['security', 'cybersecurity work and study'],
    ['creds', 'certificates, courses, achievements'],
    ['contact', 'how to reach me'],
    ['open <name>', 'open a window or link (resume, github, linkedin)'],
    ['theme <name>', THEMES.map((x) => x.id).join(' | ')],
    ['clear', 'clear the screen (Ctrl+L)'],
  ]
  return out(...rows.map(([c, d]) => ln(t(c.padEnd(14), 'accent'), t(d, 'dim'))))
}

function about(): Result {
  return out(
    plain(`${C.name}. B.Tech CSE student at JIIT Noida (2024 – 2028).`),
    plain('Did a 45-day cybersecurity internship at EduLinkUp: Nmap, Burp Suite,'),
    plain('Metasploit and Bash in lab environments.'),
    plain('Builds Android apps in Java, a Chrome extension and a Python/Flask classifier.'),
    plain('Working through TryHackMe: SOC Level 1, OWASP Top 10, Linux Fundamentals.'),
    plain('Core member of IEEE SB JIIT, NSS and the Open Source Development Club.'),
  )
}

function projectsList(): Result {
  return out(
    ...PROJECTS.flatMap((p) => [
      ln(t(`${p.id}/`.padEnd(18), 'accent'), t(p.name)),
      ln(t(''.padEnd(18)), t(`${p.tagline} · ${p.stack.join(', ')}`, 'dim')),
    ]),
    blank,
    ln(t('cat projects/<name> for details', 'dim')),
  )
}

function projectDetail(id: string): Result | null {
  const p = PROJECTS.find((x) => x.id === id)
  if (!p) return null
  return out(
    ln(t(p.name, 'accent')),
    ln(t(`${p.tagline} · ${p.stack.join(', ')}`, 'dim')),
    blank,
    ...p.points.map((pt) => plain(`- ${pt}`)),
    blank,
    ln(t(p.link ? `source: ${p.link}` : 'source: not published yet', 'dim')),
  )
}

function skills(): Result {
  return out(...RESUME_SKILLS.map((g) => ln(t(g.label.padEnd(11), 'accent'), t(g.items.join(' · ')))))
}

function history(): Result {
  return out(
    ...EXPERIENCE.flatMap((e) => [
      ln(t(e.period.padEnd(14), 'dim'), t(e.title), t(`  ${e.org}`, 'dim')),
    ]),
    blank,
    ln(t('open history for the details', 'dim')),
  )
}

function security(): Result {
  return out(
    ln(t('scope: lab and controlled environments only. no live targets.', 'dim')),
    blank,
    ln(t('internship (45 days, 2024)', 'accent')),
    ...SECURITY_COVERED.map((c) => ln(t('[ ok ] ', 'accent'), t(c))),
    blank,
    ln(t('toolbox  ', 'accent'), t(SECURITY_TOOLBOX.join(' · '))),
    blank,
    ln(t('studying now', 'accent')),
    ...LEARNING_PATHS.map((l) => ln(t('[ .. ] ', 'warn'), t(l.name), t(`  ${l.platform}`, 'dim'))),
  )
}

function creds(): Result {
  return out(
    ln(t('certificates', 'accent')),
    ...CERTIFICATIONS.map((c) => plain(`  ${c.name} · ${c.issuer} · ${c.year}`)),
    blank,
    ln(t('in progress', 'accent')),
    ...LEARNING_PATHS.map((l) => plain(`  ${l.name} · ${l.platform}`)),
    blank,
    ln(t('achievements', 'accent')),
    ...ACHIEVEMENTS.map((a) => plain(`  > ${a.text}`)),
  )
}

function contact(): Result {
  return out(
    ln(t('email     ', 'accent'), link(C.email, `mailto:${C.email}`)),
    ln(t('github    ', 'accent'), link(C.github.replace('https://', ''), C.github)),
    ln(t('linkedin  ', 'accent'), link('eishit-balyan', C.linkedin)),
    ln(t('base      ', 'accent'), t(C.location)),
    ln(t('status    ', 'accent'), t(C.status)),
  )
}

function neofetch(): Result {
  return out(
    ln(t('eishit', 'accent'), t('@'), t('jiit-noida', 'accent')),
    ln(t('-----------------', 'dim')),
    ln(t('study   ', 'accent'), t('B.Tech CSE, class of 2028')),
    ln(t('focus   ', 'accent'), t('cybersecurity, android')),
    ln(t('langs   ', 'accent'), t(RESUME_SKILLS[0].items.join(', '))),
    ln(t('shell   ', 'accent'), t('bash')),
    ln(t('status  ', 'accent'), t(C.status)),
  )
}

const CAT: Record<string, () => Result> = {
  'about.txt': about,
  'stack.txt': skills,
  'history.log': history,
  'security.log': security,
  'credentials.txt': creds,
  'contact.txt': contact,
}

export function complete(input: string): string {
  const parts = input.split(/\s+/)
  const word = parts[parts.length - 1]
  if (!word && parts.length < 2) return input
  let pool: string[]
  if (parts.length === 1) pool = COMMANDS
  else if (parts[0] === 'open') pool = [...Object.keys(WINDOW_NAMES), 'resume', 'github', 'linkedin']
  else if (parts[0] === 'theme') pool = THEMES.map((x) => x.id)
  else if (parts[0] === 'cat' || parts[0] === 'ls')
    pool = [...FILES, ...PROJECTS.map((p) => `projects/${p.id}`), ...(word.startsWith('.') ? HIDDEN : [])]
  else return input
  const hits = pool.filter((p) => p.startsWith(word))
  if (hits.length !== 1) return input
  parts[parts.length - 1] = hits[0]
  return parts.join(' ')
}

export function run(raw: string, ctx: Ctx): Result {
  const input = raw.trim()
  if (!input) return out()
  const [cmd, ...args] = input.split(/\s+/)
  const arg = args[0] ?? ''

  switch (cmd) {
    case 'help':
    case '?':
      return help()
    case 'whoami':
      return out(plain(`${C.handle}. ${C.title}.`))
    case 'about':
      return about()
    case 'projects':
      return projectsList()
    case 'skills':
      return skills()
    case 'history':
      return history()
    case 'security':
      return security()
    case 'creds':
    case 'credentials':
      return creds()
    case 'contact':
      return contact()
    case 'neofetch':
      return neofetch()
    case 'pwd':
      return out(plain(`/home/${C.handle}`))
    case 'date':
      return out(plain(new Date().toString()))
    case 'uname':
      return out(plain('EB-OS 1.0 portfolio x86_64 (it is a React app)'))
    case 'echo':
      return out(plain(args.join(' ')))
    case 'clear':
      return { lines: [], clear: true }
    case 'ls': {
      const all = args.includes('-a')
      const target = args.find((a) => !a.startsWith('-'))
      if (target === 'projects' || target === 'projects/') return out(plain(PROJECTS.map((p) => p.id).join('  ')))
      if (target) return out(ln(t(`ls: ${target}: no such file or directory`, 'err')))
      const names = [...(all ? HIDDEN : []), 'projects/', ...FILES]
      return out(plain(names.join('  ')))
    }
    case 'cat': {
      if (!arg) return out(ln(t('usage: cat <file>', 'dim')))
      if (CAT[arg]) return CAT[arg]()
      if (arg === 'resume.pdf') return out(ln(t('binary file. try: open resume', 'dim')))
      if (arg === '.flag')
        return out(
          ln(t('EB{read_the_dotfiles}', 'accent')),
          ln(t('flag captured. you check the hidden files, which is the right habit. say hi: ', 'dim'), link(C.email, `mailto:${C.email}`)),
        )
      if (arg.startsWith('projects/')) {
        const d = projectDetail(arg.slice(9).replace(/\/$/, ''))
        if (d) return d
      }
      return out(ln(t(`cat: ${arg}: no such file`, 'err')))
    }
    case 'open': {
      if (!arg) return out(ln(t('usage: open <name>  (try: open projects, open resume)', 'dim')))
      if (arg === 'resume') {
        return out(ln(t('resume: ', 'dim'), link('Eishit_Balyan_Resume.pdf', C.resume)))
      }
      if (arg === 'github') return out(ln(t('github: ', 'dim'), link(C.github, C.github)))
      if (arg === 'linkedin') return out(ln(t('linkedin: ', 'dim'), link(C.linkedin, C.linkedin)))
      const id = WINDOW_NAMES[arg]
      if (!id) return out(ln(t(`open: ${arg}: unknown. try one of: ${Object.keys(WINDOW_NAMES).join(', ')}`, 'err')))
      ctx.openWindow(id)
      return out(ln(t(`opening ${arg}…`, 'dim')))
    }
    case 'resume':
      return out(ln(t('resume: ', 'dim'), link('Eishit_Balyan_Resume.pdf', C.resume)))
    case 'github':
      return out(ln(link(C.github, C.github)))
    case 'linkedin':
      return out(ln(link(C.linkedin, C.linkedin)))
    case 'theme': {
      const match = THEMES.find((x) => x.id === arg)
      if (!match) return out(ln(t(`usage: theme <${THEMES.map((x) => x.id).join('|')}>`, 'dim')))
      ctx.setTheme(match.id)
      return out(ln(t(`theme set to ${match.id}`, 'dim')))
    }
    case 'sudo':
      return out(ln(t(`${C.handle} is not in the sudoers file. This incident will be reported.`, 'err')))
    case 'rm':
      return out(ln(t('rm: read-only file system. nice try.', 'err')))
    case 'exit':
    case 'logout':
      return out(ln(t('there is no logout, only the × button.', 'dim')))
    case 'hack':
    case 'nmap':
      return out(ln(t('lab environments only. i have scope and permission for exactly zero things here.', 'dim')))
    default:
      return out(ln(t(`${cmd}: command not found. try 'help'.`, 'err')))
  }
}
