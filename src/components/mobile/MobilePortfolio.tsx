import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Mail, Menu, X } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'
import { EXPERIENCE } from '../../data/experience'
import { PROJECTS, type Project } from '../../data/projects'
import { RESUME_SKILLS, SECURITY_TOOLBOX } from '../../data/skills'

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'focus', label: 'Focus' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

function ProjectArtwork({ id }: { id: string }) {
  if (id === 'finance-manager') {
    return (
      <div className="project-art project-art-finance" aria-hidden="true">
        <div className="art-window-bar"><span className="art-window-dots"><i/><i/><i/></span><span>POCKET / FINANCE</span><span>01</span></div>
        <div className="art-finance-body">
          <div className="art-finance-heading"><span>PERSONAL FINANCE</span><b>OVERVIEW ↗</b></div>
          <strong>Make every<br/>rupee count.</strong>
          <div className="art-finance-total"><span>MONTHLY OVERVIEW</span><b>Budget / expenses / savings</b></div>
          <div className="art-finance-bars"><i/><i/><i/><i/><i/><i/><i/><i/></div>
          <div className="art-finance-legend"><span><i/> Expenses</span><span><i/> Savings goal</span></div>
          <div className="art-finance-bottom"><span>01 / TRACK</span><span>02 / PLAN</span><span>03 / SAVE</span></div>
        </div>
      </div>
    )
  }

  if (id === 'videosync') {
    return (
      <div className="project-art project-art-video" aria-hidden="true">
        <div className="art-window-bar"><span className="art-window-dots"><i/><i/><i/></span><span>VIDEOSYNC / CONTROL</span><span>02</span></div>
        <div className="art-video-body">
          <div className="art-video-heading"><span>ACTIVE TABS</span><b>SYNC STATUS <i/></b></div>
          <div className="art-video-grid">
            <div className="art-video-tile art-video-active"><span> TAB 01 · ACTIVE</span><b>▶</b><small>PLAYING NOW</small></div>
            <div className="art-video-tile"><span>TAB 02 · IDLE</span><b>Ⅱ</b><small>PAUSED</small></div>
            <div className="art-video-tile"><span>TAB 03 · IDLE</span><b>Ⅱ</b><small>PAUSED</small></div>
          </div>
          <div className="art-video-rule"><span>ACTIVE TAB CHANGED</span><b>→</b><span>PLAYBACK SYNCED</span></div>
        </div>
      </div>
    )
  }

  return (
    <div className="project-art project-art-topic" aria-hidden="true">
      <div className="art-window-bar"><span className="art-window-dots"><i/><i/><i/></span><span>TOPICGUESSER / AI</span><span>03</span></div>
      <div className="art-topic-body">
        <div className="art-topic-file"><span>PDF / INPUT</span><b>research<br/>document.pdf</b><i>↗</i></div>
        <div className="art-topic-flow"><span/><span/><span/></div>
        <div className="art-topic-result">
          <span>MODEL OUTPUT</span>
          <b>Predicted topic</b>
          <strong>TECHNOLOGY</strong>
          <div><i/></div>
          <small>TF-IDF · CLASSIFICATION</small>
        </div>
        <div className="art-topic-foot"><span>LOGISTIC REGRESSION</span><span>NAIVE BAYES</span></div>
      </div>
    </div>
  )
}

export function MobilePortfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = ['home', 'work', 'focus', 'about', 'experience', 'contact']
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
      { rootMargin: '-16% 0px -64% 0px', threshold: [0, 0.2, 0.45, 0.7] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedProject])

  const jumpTo = (id: string) => {
    setActiveSection(id)
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mobile-portfolio">
      <header className="mobile-site-header">
        <a className="mobile-brand" href="#home" onClick={() => { setActiveSection('home'); setMenuOpen(false) }}>
          <span className="mobile-brand-mark">EB</span>
          <span className="mobile-brand-copy"><strong>Eishit Balyan</strong><small>CYBERSECURITY / SOFTWARE</small></span>
        </a>
        <div className="mobile-header-actions">
          <a className="mobile-notes-link" href="/docs/">Field notes <ArrowUpRight size={13}/></a>
          <button className="mobile-menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={17}/> : <Menu size={17}/>}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-menu-panel" aria-label="Page navigation">
            {NAV_ITEMS.map((item, index) => (
              <button type="button" key={item.id} data-active={activeSection === item.id} onClick={() => jumpTo(item.id)}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight size={14}/>
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section className="mobile-hero mobile-container" id="home">
          <div className="mobile-hero-overline">
            <span><i/> JIIT NOIDA · COMPUTER SCIENCE</span>
            <span>PORTFOLIO / 2026</span>
          </div>
          <div className="mobile-hero-layout">
            <div className="mobile-hero-copy">
              <p className="mobile-eyebrow">CYBERSECURITY &amp; SOFTWARE DEVELOPMENT</p>
              <h1>Building with<br/>curiosity.<br/><em>Thinking in systems.</em></h1>
              <p className="mobile-hero-description">
                I'm Eishit — a computer science student interested in how software is built, how systems fail, and how to make both easier to understand.
              </p>
              <div className="mobile-hero-actions">
                <button type="button" className="mobile-button mobile-button-primary" onClick={() => jumpTo('work')}>Explore selected work <ArrowDown size={14}/></button>
                <a className="mobile-text-link" href={CONTACT_INFO.resume} download="Eishit_Balyan_Resume.pdf">View résumé <ArrowUpRight size={14}/></a>
              </div>
            </div>
            <div className="mobile-portrait-wrap">
              <div className="mobile-portrait-frame">
                <img src="/portrait.jpg" alt="Portrait of Eishit Balyan" width="420" height="520" fetchPriority="high" decoding="async"/>
                <span className="mobile-portrait-caption">NOIDA, INDIA <i>·</i> AVAILABLE FOR INTERNSHIPS</span>
              </div>
              <span className="mobile-portrait-index">EB / 01</span>
            </div>
          </div>
          <div className="mobile-hero-bottom"><span>SCROLL TO EXPLORE</span><span className="mobile-scroll-line"/><span>01 — 06</span></div>
        </section>

        <section className="mobile-work-section" id="work">
          <div className="mobile-container">
            <div className="mobile-section-intro">
              <div><span className="mobile-section-kicker">01 / SELECTED WORK</span><h2>Built, tested<br/><em>and documented.</em></h2></div>
              <p>A small selection of software projects. Open a case to see the problem, implementation and tools behind it.</p>
            </div>
            <div className="mobile-project-list">
              {PROJECTS.map((project, index) => (
                <button type="button" className="mobile-work-card" key={project.id} onClick={() => setSelectedProject(project)} aria-label={`View details for ${project.name}`}>
                  <ProjectArtwork id={project.id}/>
                  <div className="mobile-work-card-info">
                    <div className="mobile-work-card-title">
                      <div><span>{String(index + 1).padStart(2, '0')} / {project.tagline}</span><h3>{project.name}</h3></div>
                      <span className="mobile-work-arrow"><ArrowUpRight size={18}/></span>
                    </div>
                    <div className="mobile-work-tags">{project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
                  </div>
                </button>
              ))}
            </div>
            <div className="mobile-work-footnote"><span>SELECTED PROJECTS</span><span>INTERFACE PREVIEWS ARE ILLUSTRATIVE</span></div>
          </div>
        </section>

        <section className="mobile-focus-section mobile-container" id="focus">
          <div className="mobile-section-heading-dark"><span className="mobile-section-kicker">02 / AREAS OF FOCUS</span><h2>Where curiosity<br/><em>turns into practice.</em></h2></div>
          <div className="mobile-focus-grid">
            <article className="mobile-focus-card"><span>01</span><h3>Security &amp; systems</h3><p>Exploring network behaviour, Linux environments, vulnerability assessment and defensive visibility.</p><div>{SECURITY_TOOLBOX.slice(0, 4).map((item) => <i key={item}>{item}</i>)}</div></article>
            <article className="mobile-focus-card"><span>02</span><h3>Application development</h3><p>Building practical Android and web applications, with attention to data flow and usable interfaces.</p><div><i>Java</i><i>Kotlin</i><i>Flutter</i><i>JavaScript</i></div></article>
            <article className="mobile-focus-card"><span>03</span><h3>Learning in public</h3><p>Turning experiments, debugging and technical reading into notes that can be revisited and explained.</p><a href="/docs/">Read field notes <ArrowUpRight size={13}/></a></article>
          </div>
        </section>

        <section className="mobile-about-section" id="about">
          <div className="mobile-container mobile-about-layout">
            <div><span className="mobile-section-kicker">03 / ABOUT</span><h2>More interested<br/>in the <em>why.</em></h2></div>
            <div className="mobile-about-copy">
              <p>I'm studying Computer Science at Jaypee Institute of Information Technology, Noida. My interests sit between cybersecurity and software engineering.</p>
              <p>I like understanding systems below the surface: tracing a network request, figuring out why an application behaves unexpectedly, or building a tool that makes a workflow clearer.</p>
              <p>The goal is to keep moving from tutorials to practical work I can test, explain and improve.</p>
              <div className="mobile-about-signoff"><span>EB.</span><span>COMPUTER SCIENCE / JIIT</span></div>
            </div>
          </div>
        </section>

        <section className="mobile-journey-section mobile-container" id="experience">
          <div className="mobile-section-heading-dark"><span className="mobile-section-kicker">04 / THE JOURNEY</span><h2>Learning by<br/><em>doing the work.</em></h2></div>
          <ol className="mobile-timeline">
            {EXPERIENCE.map((entry, index) => (
              <li key={entry.id}>
                <span className="mobile-timeline-count">0{index + 1}</span>
                <div className="mobile-timeline-content">
                  <p className="mobile-timeline-period">{entry.period}</p>
                  <h3>{entry.title}</h3>
                  <p className="mobile-timeline-org">{entry.org} · {entry.place}</p>
                  <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mobile-stack-section">
          <div className="mobile-container">
            <div className="mobile-stack-heading"><span className="mobile-section-kicker">05 / THE TOOLKIT</span><h2>Tools I work with.</h2></div>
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
          </div>
        </section>

        <section className="mobile-contact-section mobile-container" id="contact">
          <div className="mobile-contact-card">
            <span className="mobile-section-kicker">06 / START A CONVERSATION</span>
            <h2>Have something<br/><em>worth building?</em></h2>
            <p>For internships, collaboration or a technical conversation, reach out.</p>
            <a className="mobile-contact-email" href={`mailto:${CONTACT_INFO.email}`}><Mail size={17}/>{CONTACT_INFO.email}<ArrowUpRight size={16}/></a>
            <div className="mobile-social-links">
              <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a>
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a>
              <a href={CONTACT_INFO.resume} download="Eishit_Balyan_Resume.pdf">Résumé <ArrowUpRight size={13}/></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mobile-footer mobile-container">
        <span>© {new Date().getFullYear()} EISHIT BALYAN</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>BUILT WITH INTENT.</span>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div className="mobile-project-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}>
            <motion.section
              aria-labelledby="mobile-project-title"
              aria-modal="true"
              className="mobile-project-sheet"
              role="dialog"
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 22, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-sheet-top"><span>PROJECT NOTES / {selectedProject.tagline.toUpperCase()}</span><button type="button" aria-label="Close project details" onClick={() => setSelectedProject(null)}><X size={17}/></button></div>
              <h2 id="mobile-project-title">{selectedProject.name}</h2>
              <div className="mobile-chip-list">{selectedProject.stack.map((item) => <span className="mobile-chip" key={item}>{item}</span>)}</div>
              <ul className="mobile-project-points">{selectedProject.points.map((point) => <li key={point}>{point}</li>)}</ul>
              {selectedProject.link && <a className="mobile-button mobile-button-primary" href={selectedProject.link} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={14}/></a>}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
