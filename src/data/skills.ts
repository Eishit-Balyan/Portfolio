/** Straight from the resume's Technical Skills section. */
export const RESUME_SKILLS: { label: string; items: string[] }[] = [
  { label: 'languages', items: ['Java', 'Kotlin', 'Dart', 'C++', 'C', 'JavaScript'] },
  {
    label: 'android',
    items: [
      'Android Studio',
      'Activities',
      'Intents',
      'Fragments',
      'SQLite',
      'SharedPreferences',
      'RecyclerView',
      'ListView',
    ],
  },
  { label: 'flutter', items: ['Flutter SDK', 'Dart', 'Material Design', 'State Management'] },
  { label: 'tools', items: ['Git', 'GitHub', 'VS Code', 'Firebase (basics)', 'REST APIs'] },
]

export const SECURITY_TOOLBOX = ['Nmap', 'Burp Suite', 'Metasploit', 'Bash', 'Linux']

/** Activities named on the resume for the EduLinkUp internship. */
export const SECURITY_COVERED = [
  'network scanning',
  'vulnerability identification',
  'service enumeration',
  'exploitation basics',
  'security reporting',
  'recon automation (Bash)',
]


/** Short, scannable version of the internship for the mobile Cybersecurity panel. */
export const SECURITY_HIGHLIGHTS = [
  'Network scanning and vulnerability identification in Linux lab environments.',
  'Automated reconnaissance with Bash scripts.',
  'Service enumeration, exploitation basics and reporting in controlled environments.',
]

/** Curated subset of the resume's Technical Skills for quick reading. */
export const DEV_HIGHLIGHTS: { label: string; items: string[] }[] = [
  { label: 'languages', items: ['Java', 'Kotlin', 'Dart', 'C++', 'C', 'JavaScript'] },
  { label: 'mobile', items: ['Android Studio', 'Flutter', 'SQLite', 'Firebase (basics)'] },
  { label: 'tools', items: ['Git', 'GitHub', 'VS Code', 'REST APIs'] },
]
