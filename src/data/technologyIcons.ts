/**
 * Central map from technology id to its locally stored logo.
 * Files live in /public/icons/technologies (see the README there for sources
 * and licences). Nothing is loaded from a remote URL.
 */

export type TechIconSource = 'devicon' | 'simple-icons' | 'nmap'

export interface TechIcon {
  /** public path, served from the site root */
  src: string
  source: TechIconSource
  /**
   * Brand colour is too dark to read on the charcoal background, so the logo
   * is drawn on a light plate instead of being recoloured.
   */
  plate?: boolean
}

const dir = '/icons/technologies'

export const TECH_ICONS = {
  cplusplus: { src: `${dir}/cplusplus.svg`, source: 'devicon' },
  java: { src: `${dir}/java.svg`, source: 'devicon' },
  python: { src: `${dir}/python.svg`, source: 'devicon' },
  javascript: { src: `${dir}/javascript.svg`, source: 'devicon' },
  typescript: { src: `${dir}/typescript.svg`, source: 'devicon' },
  react: { src: `${dir}/react.svg`, source: 'devicon' },
  nodejs: { src: `${dir}/nodejs.svg`, source: 'devicon' },
  fastapi: { src: `${dir}/fastapi.svg`, source: 'devicon' },
  django: { src: `${dir}/django.svg`, source: 'devicon', plate: true },
  flutter: { src: `${dir}/flutter.svg`, source: 'devicon' },
  postgresql: { src: `${dir}/postgresql.svg`, source: 'devicon' },
  sqlite: { src: `${dir}/sqlite.svg`, source: 'devicon' },
  git: { src: `${dir}/git.svg`, source: 'devicon' },
  github: { src: `${dir}/github.svg`, source: 'devicon', plate: true },
  linux: { src: `${dir}/linux.svg`, source: 'devicon' },
  kalilinux: { src: `${dir}/kalilinux.svg`, source: 'devicon' },
  wireshark: { src: `${dir}/wireshark.svg`, source: 'simple-icons' },
  burpsuite: { src: `${dir}/burpsuite.svg`, source: 'simple-icons' },
  nmap: { src: `${dir}/nmap.svg`, source: 'nmap' },
  metasploit: { src: `${dir}/metasploit.svg`, source: 'simple-icons' },
} as const satisfies Record<string, TechIcon>

export type TechId = keyof typeof TECH_ICONS

/** Typed lookup that exposes the optional `plate` flag on every entry. */
export function getTechIcon(id: TechId): TechIcon {
  return TECH_ICONS[id]
}
