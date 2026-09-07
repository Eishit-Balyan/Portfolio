export interface Project {
  name: string
  description: string
  tags: string[]
  image: string
  link: string
}

// Replace `image` paths with your own PNGs under /public/projects/
export const PROJECTS: Project[] = [
  {
    name: 'Weatherly',
    description: 'A weather app with real-time data, charts and forecasts.',
    tags: ['React', 'TypeScript', 'API'],
    image: '/projects/weatherly.png',
    link: '#',
  },
]
