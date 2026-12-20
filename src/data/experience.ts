export interface HistoryEntry {
  id: string
  kind: 'work' | 'volunteer' | 'education'
  period: string
  title: string
  org: string
  place: string
  points: string[]
}

/** Newest first. */
export const EXPERIENCE: HistoryEntry[] = [
  {
    id: 'edulinkup',
    kind: 'work',
    period: '2024 · 45 days',
    title: 'Cybersecurity Intern',
    org: 'EduLinkUp',
    place: 'Remote',
    points: [
      'Network scanning and vulnerability identification with Nmap, Burp Suite and Metasploit in Linux-based lab environments.',
      'Automated repetitive reconnaissance with Bash scripts, cutting manual scanning effort across assessment cycles.',
      'Worked through service enumeration, exploitation basics and security reporting in controlled environments.',
    ],
  },
  {
    id: 'clubs',
    kind: 'volunteer',
    period: 'ongoing',
    title: 'Volunteer / Core Member',
    org: 'IEEE SB JIIT · NSS · Open Source Development Club',
    place: 'JIIT, Noida',
    points: [
      'Coordinated technical workshops, hackathons and club events, and handled design and outreach material.',
      'Contributed to open-source projects and helped run cross-domain club initiatives.',
    ],
  },
  {
    id: 'jiit',
    kind: 'education',
    period: '2024 – 2028',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'Jaypee Institute of Information Technology',
    place: 'Noida, India',
    points: ['CGPA 7.5'],
  },
  {
    id: 'school',
    kind: 'education',
    period: '2022 – 2024',
    title: 'Senior Secondary (Class XII)',
    org: 'S.D. Public School',
    place: 'Muzaffarnagar, India',
    points: ['93.4%'],
  },
]
