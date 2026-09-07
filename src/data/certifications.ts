export interface Certification {
  name: string
  issuer: string
  year: string
  link: string
}

export const CERTIFICATIONS: Certification[] = [
  { name: 'Meta Frontend Developer', issuer: 'Meta', year: '2024', link: '#' },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', year: '2023', link: '#' },
  { name: 'MongoDB Associate', issuer: 'MongoDB', year: '2023', link: '#' },
]
