export interface ExperienceItem {
  period: string
  role: string
  org: string
  description: string
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2022 — Present',
    role: 'Senior Frontend Developer',
    org: 'Technova Inc.',
    description: 'Lead the frontend development of a high-traffic SaaS platform.',
  },
  {
    period: '2019 — 2022',
    role: 'Web Developer',
    org: 'Creative Studio',
    description: 'Built interactive marketing sites and internal tools for clients.',
  },
  {
    period: '2018 — 2019',
    role: 'Junior Developer',
    org: 'Startup Hub',
    description: 'Assisted in building MVP applications for early-stage startups.',
  },
]
