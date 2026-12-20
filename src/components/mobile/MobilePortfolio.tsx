import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, X } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'
import { EXPERIENCE } from '../../data/experience'
import { PROJECTS, type Project } from '../../data/projects'
import { RESUME_SKILLS, SECURITY_TOOLBOX } from '../../data/skills'
import { OrganicCardSmall } from '../ui/organic-card-small'

export function MobilePortfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const sections = ['home', 'work', 'stack', 'experience', 'contact']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.2, 0.45, 0.7] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const jumpTo = (id: string) => {
    setActiveSection(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mobile-portfolio min-h-screen">
      <header className="mobile-site-header sticky top-0 z-40">
        <a className="mobile-brand" href="#home" onClick={() => setActiveSection('home')}>
          <span className="mobile-brand-mark">EB</span>
          <span><strong>Eishit Balyan</strong><small>CYBERSECURITY · DEVELOPMENT</small></span>
        </a>
        <a className="mobile-header-docs" href="/docs/" aria-label="Open writeups and documentation">
          <span>NOTES</span><ArrowUpRight size={15} />
        </a>
      </header>

      <main>
        <section className="mobile-hero mobile-container" id="home">
          <p className="mobile-eyebrow"><span className="mobile-status-dot" /> JIIT NOIDA · B.TECH CSE</p>
          <h1>Building, breaking<br/><em>and understanding.</em></h1>
          <p className="mobile-hero-copy">
            I'm Eishit — a computer science student exploring cybersecurity while building web and Android applications.
            Most of what I learn comes from projects, labs and figuring out why something broke.
          </p>
          <div className="mobile-hero-actions">
            <button type="button" className="mobile-button mobile-button-primary" onClick={() => jumpTo('work')}>
              Selected work <ArrowDown size={15} />
            </button>
            <a className="mobile-button mobile-button-quiet" href={CONTACT_INFO.resume} download="Eishit_Balyan_Resume.pdf">
              Resume <ArrowUpRight size={15}/>
            </a>
          </div>
          <a href="/docs/" className="mobile-docs-callout">
            <span className="mobile-docs-icon">✎</span>
            <span><strong>Read My Writeups &amp; Docs</strong><small>Project notes · Technical manuals · Lab write-ups</small></span>
            <ArrowUpRight size={17}/>
          </a>
          <div className="mobile-hero-meta">
            <span>BASED IN {CONTACT_INFO.location.toUpperCase()}</span>
            <span>{CONTACT_INFO.status.toUpperCase()}</span>
          </div>
        </section>

        <section className="mobile-section mobile-container" id="about">
          <div className="mobile-section-heading"><span>01 / ABOUT</span><h2>A bit about me</h2></div>
          <p className="mobile-body-copy">
            I'm studying Computer Science at Jaypee Institute of Information Technology, Noida. My current focus is learning how systems behave — from Linux internals and network traffic to application security — while continuing to build practical software.
          </p>
          <p className="mobile-body-copy">
            I enjoy working across the stack, documenting what I build, and turning coursework or experiments into something that can be tested and explained.
          </p>
        </section>

        <section className="mobile-section mobile-container" id="work">
          <div className="mobile-section-heading"><span>02 / SELECTED WORK</span><h2>Things I've built</h2></div>
          <div className="mobile-project-list">
            {PROJECTS.map((project) => (
              <OrganicCardSmall
                key={project.id}
                category={project.tagline}
                title={project.name}
                previewLabel={project.stack.slice(0, 3).join(' / ').toUpperCase()}
                onActivate={() => setSelectedProject(project)}
                className="mobile-project-card"
              />
            ))}
          </div>
        </section>

        <section className="mobile-section mobile-container" id="stack">
          <div className="mobile-section-heading"><span>03 / TECHNOLOGIES</span><h2>Tools in my kit</h2></div>
          <div className="mobile-stack-groups">
            {RESUME_SKILLS.map((group) => (
              <div className="mobile-stack-group" key={group.label}>
                <h3>{group.label}</h3>
                <div className="mobile-chip-list">{group.items.map((item) => <span className="mobile-chip" key={item}>{item}</span>)}</div>
              </div>
            ))}
            <div className="mobile-stack-group">
              <h3>security tools</h3>
              <div className="mobile-chip-list">{SECURITY_TOOLBOX.map((item) => <span className="mobile-chip mobile-chip-security" key={item}>{item}</span>)}</div>
            </div>
          </div>
        </section>

        <section className="mobile-section mobile-container" id="experience">
          <div className="mobile-section-heading"><span>04 / EXPERIENCE</span><h2>Where I've been</h2></div>
          <ol className="mobile-timeline">
            {EXPERIENCE.map((entry) => (
              <li key={entry.id}>
                <span className="mobile-timeline-dot" />
                <p className="mobile-timeline-period">{entry.period}</p>
                <h3>{entry.title}</h3>
                <p className="mobile-timeline-org">{entry.org} · {entry.place}</p>
                <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="mobile-section mobile-container mobile-contact-section" id="contact">
          <div className="mobile-section-heading"><span>05 / CONTACT</span><h2>Let's talk.</h2></div>
          <p className="mobile-body-copy">For internships, collaboration or a technical conversation, reach out.</p>
          <a className="mobile-contact-email" href={`mailto:${CONTACT_INFO.email}`}><Mail size={18}/>{CONTACT_INFO.email}<ArrowUpRight size={16}/></a>
          <div className="mobile-social-links">
            <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
          </div>
        </section>
      </main>

      <footer className="mobile-footer mobile-container">
        <span>© {new Date().getFullYear()} Eishit Balyan</span>
        <span>Made with curiosity, not templates.</span>
      </footer>

      <nav className="mobile-bottom-nav" aria-label="Mobile section navigation">
        {[
          { id: 'home', label: 'Home' },
          { id: 'work', label: 'Work' },
          { id: 'stack', label: 'Stack' },
          { id: 'experience', label: 'History' },
          { id: 'contact', label: 'Contact' },
        ].map((item) => (
          <button type="button" key={item.id} data-active={activeSection === item.id} onClick={() => jumpTo(item.id)}>
            {item.label}
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="mobile-project-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.section
              aria-labelledby="mobile-project-title"
              aria-modal="true"
              className="mobile-project-sheet"
              role="dialog"
              initial={{ y: 36, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 24, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-sheet-grabber" />
              <div className="mobile-sheet-heading">
                <div><p>{selectedProject.tagline}</p><h2 id="mobile-project-title">{selectedProject.name}</h2></div>
                <button type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={18}/></button>
              </div>
              <div className="mobile-chip-list">{selectedProject.stack.map((item) => <span className="mobile-chip" key={item}>{item}</span>)}</div>
              <ul className="mobile-project-points">{selectedProject.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {selectedProject.link && <a className="mobile-button mobile-button-primary" href={selectedProject.link} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={15}/></a>}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
