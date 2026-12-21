import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Eishit Balyan — Field Notes',
  description: 'Engineering documentation, architecture notes, and cybersecurity lab write-ups.',
  base: '/docs/',
  outDir: '../dist/docs',
  cleanUrls: true,
  appearance: false,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    [
      'link',
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap',
      },
    ],
  ],

  themeConfig: {
    siteTitle: 'Field Notes',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Search notes',
            buttonAriaLabel: 'Search documentation',
          },
        },
      },
    },

    outline: {
      level: [2, 3],
      label: 'On this page',
    },

    nav: [
      { text: 'Overview', link: '/' },
      { text: 'Daily Log', link: '/daily/' },
      {
        text: 'Architecture',
        items: [
          { text: 'Workstation System', link: '/architecture/workstation' },
        ],
      },
      {
        text: 'Projects',
        items: [
          { text: 'Weatherly', link: '/projects/weatherly' },
        ],
      },
      {
        text: 'Security Labs',
        items: [
          { text: 'Lab Index', link: '/labs/overview' },
          { text: 'Active Directory & WEF', link: '/labs/active-directory' },
          { text: 'Detection & Packet Analysis', link: '/labs/detection-engineering' },
          { text: 'Web Security (OAST & SSRF)', link: '/labs/web-security' },
          { text: 'Malware Sandbox', link: '/labs/malware-sandbox' },
        ],
      },
    ],

    sidebar: [
      {
        text: 'Field Journal',
        collapsed: false,
        items: [
          { text: 'Overview', link: '/' },
          { text: 'Workstation Architecture', link: '/architecture/workstation' },
        ],
      },
      {
        text: 'Projects',
        collapsed: false,
        items: [
          { text: 'Weatherly', link: '/projects/weatherly' },
        ],
      },
      {
        text: 'Security Labs',
        collapsed: false,
        items: [
          { text: 'Lab Index', link: '/labs/overview' },
          { text: 'Active Directory & WEF', link: '/labs/active-directory' },
          { text: 'Detection & Packet Analysis', link: '/labs/detection-engineering' },
          { text: 'Web Security (OAST & SSRF)', link: '/labs/web-security' },
          { text: 'Malware Analysis Sandbox', link: '/labs/malware-sandbox' },
          { text: 'Sample Filing', link: '/labs/sample-filing' },
        ],
      },
      {
        text: 'Daily Log',
        collapsed: false,
        items: [
          { text: 'Daily Journal', link: '/daily/' },
        ],
      },
    ],

    docFooter: {
      prev: 'Previous note',
      next: 'Next note',
    },
  },
})
