import { PROJECTS } from './projects'
import type { TechId } from './technologyIcons'

/**
 * ============================================================================
 * TECHNOLOGY SHOWCASE DATA
 * ============================================================================
 * - `description` says what the technology is for. It is not a claim about
 *   how well you know it, and there are deliberately no proficiency ratings.
 * - `usedIn` links a technology to work you can point to. Only add an entry
 *   when it is true. An empty list is shown honestly as "no linked work yet".
 *     { kind: 'project', ref: <name in projects.ts> }
 *     { kind: 'work',    note: <short text> }   // internship or similar
 *     { kind: 'site',    note: <short text> }   // this portfolio
 *     { kind: 'listed',  note: <short text> }   // named on the resume, no project yet
 *   Project entries are looked up at render time, so titles stay in sync with
 *   projects.ts.
 * ============================================================================
 */

export type TechCategory =
  | 'language'
  | 'frontend'
  | 'backend'
  | 'mobile'
  | 'database'
  | 'tooling'
  | 'os'
  | 'security'

export type TechUsage =
  | { kind: 'project'; ref: string }
  | { kind: 'work'; note: string }
  | { kind: 'site'; note: string }
  | { kind: 'listed'; note: string }

export interface Technology {
  id: TechId
  name: string
  category: TechCategory
  description: string
  usedIn: TechUsage[]
}

export const TECHNOLOGIES: Technology[] = [
  {
    id: 'cplusplus',
    name: 'C++',
    category: 'language',
    description:
      'Compiled general-purpose language with direct control over memory. Used for systems software, game engines and performance-critical code.',
    usedIn: [
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'language',
    description:
      'Statically typed, object-oriented language that runs on the JVM. Common in enterprise back ends and Android development.',
    usedIn: [
      { kind: 'project', ref: 'finance-manager' },
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'language',
    description:
      'Readable high-level language used for scripting, automation, web back ends, data work and security tooling.',
    usedIn: [
      { kind: 'project', ref: 'topicguesser' },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'language',
    description:
      'The language of the browser, also used on servers. It drives page behaviour and interactivity.',
    usedIn: [
      { kind: 'project', ref: 'videosync' },
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'language',
    description:
      'JavaScript with static types. Catches many mistakes at compile time and makes larger codebases easier to maintain.',
    usedIn: [
      { kind: 'site', note: 'This portfolio is written in TypeScript' },
    ],
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'frontend',
    description:
      'Component-based JavaScript library for building user interfaces out of small, reusable pieces.',
    usedIn: [
      { kind: 'site', note: 'This portfolio is built with React' },
    ],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'backend',
    description:
      'JavaScript runtime outside the browser. Used for servers, APIs, command-line tools and build tooling.',
    usedIn: [
      { kind: 'site', note: 'Build tooling for this portfolio (Vite, npm)' },
    ],
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'backend',
    description:
      'Python web framework for typed, async HTTP APIs. Generates interactive OpenAPI documentation automatically.',
    usedIn: [],
  },
  {
    id: 'django',
    name: 'Django',
    category: 'backend',
    description:
      'Batteries-included Python web framework with an ORM, authentication and an admin interface.',
    usedIn: [],
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'mobile',
    description:
      "Google's UI toolkit for building mobile, web and desktop apps from a single Dart codebase.",
    usedIn: [
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    description:
      'Open-source relational database known for standards compliance, extensibility and strong transactional guarantees.',
    usedIn: [],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    category: 'database',
    description:
      'Serverless SQL database stored in a single file. Used for local storage, prototypes and embedded applications.',
    usedIn: [
      { kind: 'project', ref: 'finance-manager' },
    ],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tooling',
    description:
      'Distributed version control system for tracking changes, branching and merging code.',
    usedIn: [
      { kind: 'site', note: 'Version history for this portfolio' },
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tooling',
    description:
      'Hosts Git repositories and adds pull requests, code review and workflow automation on top.',
    usedIn: [
      { kind: 'site', note: 'Hosts the source of this portfolio' },
      { kind: 'listed', note: 'Listed under Technical Skills on my resume' },
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'os',
    description:
      'Open-source operating-system kernel behind most servers and a large share of development and security environments.',
    usedIn: [
      { kind: 'work', note: 'EduLinkUp internship, Linux-based lab environments' },
    ],
  },
  {
    id: 'kalilinux',
    name: 'Kali Linux',
    category: 'os',
    description:
      'Debian-based distribution that ships with tools for penetration testing and security research.',
    usedIn: [],
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'security',
    description:
      'Packet analyzer for capturing network traffic and inspecting it protocol by protocol.',
    usedIn: [],
  },
  {
    id: 'burpsuite',
    name: 'Burp Suite',
    category: 'security',
    description:
      'Web security testing toolkit built around an intercepting proxy for inspecting and modifying HTTP traffic.',
    usedIn: [
      { kind: 'work', note: 'EduLinkUp internship, Linux-based lab environments' },
    ],
  },
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'security',
    description:
      'Network scanner for discovering hosts, open ports and the services running on them.',
    usedIn: [
      { kind: 'work', note: 'EduLinkUp internship, Linux-based lab environments' },
    ],
  },
  {
    id: 'metasploit',
    name: 'Metasploit',
    category: 'security',
    description:
      'Penetration-testing framework for developing and running exploits against systems you are authorised to test.',
    usedIn: [
      { kind: 'work', note: 'EduLinkUp internship, Linux-based lab environments' },
    ],
  },
]

export interface TechRow {
  id: string
  label: string
  /** `left` moves the track leftwards, `right` moves it rightwards */
  direction: 'left' | 'right'
  ids: TechId[]
}

/** Two rows that scroll in opposite directions. Together they hold all 20. */
export const TECH_ROWS: TechRow[] = [
  {
    id: 'build',
    label: 'languages & frameworks',
    direction: 'left',
    ids: [
      'cplusplus',
      'java',
      'python',
      'javascript',
      'typescript',
      'react',
      'nodejs',
      'fastapi',
      'django',
      'flutter',
    ],
  },
  {
    id: 'ops',
    label: 'data, tooling & security',
    direction: 'right',
    ids: [
      'postgresql',
      'sqlite',
      'git',
      'github',
      'linux',
      'kalilinux',
      'wireshark',
      'burpsuite',
      'nmap',
      'metasploit',
    ],
  },
]

const BY_ID = new Map(TECHNOLOGIES.map((t) => [t.id, t]))

export function getTechnology(id: TechId): Technology {
  const tech = BY_ID.get(id)
  if (!tech) throw new Error(`Unknown technology id: ${id}`)
  return tech
}

export interface ResolvedUsage {
  key: string
  kind: TechUsage['kind']
  label: string
  detail?: string
}

/** Turns `usedIn` references into display rows. Dangling references are dropped. */
export function resolveUsage(tech: Technology): ResolvedUsage[] {
  const out: ResolvedUsage[] = []
  for (const u of tech.usedIn) {
    if (u.kind === 'project') {
      const p = PROJECTS.find((x) => x.id === u.ref)
      if (p) out.push({ key: `project:${p.id}`, kind: 'project', label: p.name, detail: p.tagline })
    } else {
      out.push({ key: `${u.kind}:${u.note}`, kind: u.kind, label: u.note })
    }
  }
  return out
}
