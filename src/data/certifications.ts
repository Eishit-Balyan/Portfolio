export interface Certification {
  name: string
  issuer: string
  year: string
  /** Add a verification link (Credly, issuer page) when you have one. */
  link?: string
}

export interface LearningPath {
  name: string
  platform: string
  status: 'ongoing' | 'completed'
}

export interface Achievement {
  text: string
}

export const CERTIFICATIONS: Certification[] = [
  { name: 'Cybersecurity Essentials', issuer: 'Cisco Networking Academy', year: '2024' },
]

/**
 * Labs and learning paths shown on the Cybersecurity panel and in the terminal.
 * Add only labs you have actually done, e.g.
 *   { name: '<room or box name>', platform: 'TryHackMe', status: 'completed' },
 */
export const LEARNING_PATHS: LearningPath[] = [
  { name: 'SOC Level 1', platform: 'TryHackMe', status: 'ongoing' },
  { name: 'OWASP Top 10', platform: 'TryHackMe', status: 'ongoing' },
  { name: 'Linux Fundamentals', platform: 'TryHackMe', status: 'ongoing' },
]

export const ACHIEVEMENTS: Achievement[] = [
  { text: 'Abstract selected for the IEEE SB JIIT 1st Research Forum publication booklet.' },
  {
    text: 'Finalist in the Climate Data Hackathon by EPAM India; selected for the presenting rounds at OSDHACK and Lumina Hackathon.',
  },
  { text: '1st prize, Football Competition, Induction Sports (Wish Town Campus).' },
]
