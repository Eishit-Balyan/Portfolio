/**
 * Contact and profile details, taken from the resume.
 * The phone number is deliberately not published on the site (it invites spam);
 * it is only in the downloadable resume.
 */
export interface ContactDetails {
  name: string
  handle: string
  title: string
  email: string
  location: string
  status: string
  linkedin: string
  github: string
  repo: string
  resume: string
}

export const CONTACT_INFO: ContactDetails = {
  name: 'Eishit Balyan',
  handle: 'eishit',
  title: 'Cybersecurity student · Android & web developer',
  email: 'icon.cseb@gmail.com',
  location: 'Noida, India',
  // Edit this line if it is not accurate for you.
  status: 'open to internships',
  linkedin: 'https://www.linkedin.com/in/eishit-balyan-a39320306/',
  github: 'https://github.com/Eishit-Balyan',
  repo: 'https://github.com/Eishit-Balyan/Portfolio',
  resume: '/Eishit_Balyan_Resume.pdf',
}
