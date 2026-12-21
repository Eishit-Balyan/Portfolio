import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, FileText, Mail, X } from 'lucide-react'
import { CONTACT_INFO } from '../../data/contact'
import { EXPERIENCE } from '../../data/experience'
import { PROJECTS } from '../../data/projects'
import { RESUME_SKILLS, SECURITY_COVERED, SECURITY_TOOLBOX } from '../../data/skills'

const DOSSIER_FILES = [
  { id: 'about', number: '001', label: 'About', type: 'PROFILE / BIO' },
  { id: 'projects', number: '002', label: 'Projects', type: 'SELECTED WORK' },
  { id: 'security', number: '003', label: 'Cybersecurity', type: 'SECURITY PRACTICE' },
  { id: 'development', number: '004', label: 'Development', type: 'SOFTWARE / BUILD' },
  { id: 'experience', number: '005', label: 'Experience', type: 'WORK HISTORY' },
  { id: 'education', number: '006', label: 'Education', type: 'ACADEMIC RECORD' },
  { id: 'activities', number: '007', label: 'Activities', type: 'COMMUNITY / LEADERSHIP' },
  { id: 'toolkit', number: '008', label: 'Toolkit', type: 'TECHNICAL INDEX' },
  { id: 'contact', number: '009', label: 'Contact & Notes', type: 'CONNECTIONS / WRITING' },
] as const

type DossierFileId = (typeof DOSSIER_FILES)[number]['id']

function DossierField({ label, value }: { label: string; value: string }) {
  return (
    <div className="dossier-field">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

function DossierTags({ items }: { items: string[] }) {
  return <div className="dossier-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
}

function DossierRecord({ index, eyebrow, title, description, points, stack }: {
  index: string
  eyebrow: string
  title: string
  description: string
  points?: string[]
  stack?: string[]
}) {
  return (
    <article className="dossier-record">
      <div className="dossier-record-top"><span>{index} / {eyebrow}</span><i>RECORD</i></div>
      <h3>{title}</h3>
      <p>{description}</p>
      {points && <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>}
      {stack && <DossierTags items={stack}/>}
    </article>
  )
}

function DossierContents({ id }: { id: DossierFileId }) {
  if (id === 'about') {
    return (
      <>
        <p className="dossier-lead">A computer science student interested in understanding how software is built, how systems fail, and how to make both easier to reason about.</p>
        <p className="dossier-paragraph">I'm studying Computer Science at Jaypee Institute of Information Technology, Noida. My interests sit between cybersecurity and software engineering: tracing network behaviour, working in Linux environments, and building applications that solve practical problems.</p>
        <div className="dossier-field-grid">
          <DossierField label="CURRENT ROLE" value="Student · B.Tech CSE"/>
          <DossierField label="INSTITUTE" value="JIIT, Noida"/>
          <DossierField label="LOCATION" value={CONTACT_INFO.location}/>
          <DossierField label="AVAILABILITY" value={CONTACT_INFO.status}/>
        </div>
      </>
    )
  }

  if (id === 'projects') {
    return (
      <>
        <p className="dossier-lead">A selection of applications and tools, with the implementation details behind each build.</p>
        {PROJECTS.map((project, index) => (
          <DossierRecord
            key={project.id}
            index={String(index + 1).padStart(2, '0')}
            eyebrow={project.tagline}
            title={project.name}
            description={project.points[0]}
            points={project.points.slice(1)}
            stack={project.stack}
          />
        ))}
        <p className="dossier-footnote">Only projects with a verified public destination receive an external project link in this portfolio.</p>
      </>
    )
  }

  if (id === 'security') {
    const internship = EXPERIENCE.find((entry) => entry.id === 'edulinkup')
    return (
      <>
        <p className="dossier-lead">Hands-on cybersecurity learning focused on network discovery, vulnerability identification and practical security tooling.</p>
        {internship && (
          <DossierRecord
            index="01"
            eyebrow="INTERNSHIP"
            title={internship.title}
            description={`${internship.org} · ${internship.place} · ${internship.period}`}
            points={internship.points}
            stack={SECURITY_TOOLBOX}
          />
        )}
        <div className="dossier-subheading"><span>AREAS COVERED</span><small>FROM RESUME</small></div>
        <DossierTags items={SECURITY_COVERED}/>
        <div className="dossier-subheading"><span>SECURITY TOOLBOX</span><small>TOOLS</small></div>
        <DossierTags items={SECURITY_TOOLBOX}/>
      </>
    )
  }

  if (id === 'development') {
    return (
      <>
        <p className="dossier-lead">Application development across Android, cross-platform UI and general-purpose programming.</p>
        {RESUME_SKILLS.filter((group) => group.label !== 'tools').map((group, index) => (
          <div className="dossier-skill-group" key={group.label}>
            <div className="dossier-record-top"><span>0{index + 1} / {group.label}</span><i>SKILLS</i></div>
            <DossierTags items={group.items}/>
          </div>
        ))}
      </>
    )
  }

  if (id === 'experience') {
    return (
      <>
        <p className="dossier-lead">Practical exposure, collaborative work and ongoing learning.</p>
        {EXPERIENCE.filter((entry) => entry.kind === 'work').map((entry, index) => (
          <DossierRecord
            key={entry.id}
            index={String(index + 1).padStart(2, '0')}
            eyebrow={entry.period}
            title={entry.title}
            description={`${entry.org} · ${entry.place}`}
            points={entry.points}
          />
        ))}
      </>
    )
  }

  if (id === 'education') {
    return (
      <>
        <p className="dossier-lead">Academic background and current study.</p>
        {EXPERIENCE.filter((entry) => entry.kind === 'education').map((entry, index) => (
          <DossierRecord
            key={entry.id}
            index={String(index + 1).padStart(2, '0')}
            eyebrow={entry.period}
            title={entry.title}
            description={`${entry.org} · ${entry.place}`}
            points={entry.points}
          />
        ))}
      </>
    )
  }

  if (id === 'activities') {
    return (
      <>
        <p className="dossier-lead">Community roles and student-led activities across technology, volunteering and open source.</p>
        {EXPERIENCE.filter((entry) => entry.kind === 'volunteer').map((entry, index) => (
          <DossierRecord
            key={entry.id}
            index={String(index + 1).padStart(2, '0')}
            eyebrow={entry.period}
            title={entry.title}
            description={`${entry.org} · ${entry.place}`}
            points={entry.points}
          />
        ))}
      </>
    )
  }

  if (id === 'toolkit') {
    return (
      <>
        <p className="dossier-lead">A practical index of languages, platforms and developer tools listed in the technical skills section.</p>
        {RESUME_SKILLS.map((group, index) => (
          <div className="dossier-skill-group" key={group.label}>
            <div className="dossier-record-top"><span>0{index + 1} / {group.label}</span><i>INDEX</i></div>
            <DossierTags items={group.items}/>
          </div>
        ))}
        <div className="dossier-skill-group">
          <div className="dossier-record-top"><span>05 / SECURITY</span><i>INDEX</i></div>
          <DossierTags items={SECURITY_TOOLBOX}/>
        </div>
      </>
    )
  }

  return (
    <>
      <p className="dossier-lead">For internship opportunities, collaboration, technical discussions and longer-form project notes.</p>
      <div className="dossier-contact-list">
        <a href={`mailto:${CONTACT_INFO.email}`}><span><small>EMAIL</small><strong>{CONTACT_INFO.email}</strong></span><Mail size={16}/></a>
        <a href={CONTACT_INFO.github} target="_blank" rel="noreferrer"><span><small>GITHUB</small><strong>github.com/Eishit-Balyan</strong></span><ArrowUpRight size={16}/></a>
        <a href={CONTACT_INFO.linkedin} target="_blank" rel="noreferrer"><span><small>LINKEDIN</small><strong>Connect professionally</strong></span><ArrowUpRight size={16}/></a>
        <a href={CONTACT_INFO.resume} download="Eishit_Balyan_Resume.pdf"><span><small>DOCUMENT</small><strong>Download résumé</strong></span><ArrowUpRight size={16}/></a>
        <a href="/docs/"><span><small>FIELD NOTES</small><strong>Technical write-ups &amp; lab notes</strong></span><FileText size={16}/></a>
      </div>
      <div className="dossier-field-grid">
        <DossierField label="LOCATION" value={CONTACT_INFO.location}/>
        <DossierField label="STATUS" value={CONTACT_INFO.status}/>
      </div>
    </>
  )
}

export function MobilePortfolio() {
  const [activeFile, setActiveFile] = useState<DossierFileId | null>(null)
  const selectedFile = DOSSIER_FILES.find((file) => file.id === activeFile)

  useEffect(() => {
    if (!activeFile) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveFile(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [activeFile])

  return (
    <div className="mobile-portfolio dossier-portfolio">
      <header className="dossier-header">
        <a className="dossier-wordmark" href="/" aria-label="Return to desktop portfolio"><span>EB</span><strong>EISHIT / ARCHIVE</strong></a>
        <span className="dossier-header-status"><i/> SYSTEM ONLINE</span>
      </header>

      <main className="dossier-main">
        <div className="dossier-topline"><span>PERSONAL PORTFOLIO / CLASSIFIED INDEX</span><span>NO. 001—009</span></div>

        <section className="dossier-profile" aria-labelledby="dossier-name">
          <div className="dossier-profile-tab"><span>000</span><strong>IDENTITY RECORD</strong><small>PRIMARY FILE</small></div>
          <div className="dossier-profile-content">
            <div className="dossier-profile-photo">
              <img src="/portrait.jpg" alt="Portrait of Eishit Balyan" width="420" height="520" fetchPriority="high" decoding="async"/>
              <span>SUBJECT / EB-01</span>
            </div>
            <div className="dossier-profile-copy">
              <span className="dossier-field-label">NAME / SUBJECT</span>
              <h1 id="dossier-name">{CONTACT_INFO.name}</h1>
              <p>{CONTACT_INFO.title}</p>
              <div className="dossier-status"><i/>{CONTACT_INFO.status.toUpperCase()}</div>
            </div>
          </div>
          <div className="dossier-profile-footer">
            <span><small>BASE</small><strong>{CONTACT_INFO.location}</strong></span>
            <span><small>INSTITUTE</small><strong>JIIT / NOIDA</strong></span>
            <span><small>DISCIPLINE</small><strong>CS / CYBER</strong></span>
          </div>
        </section>

        <section className="dossier-index" aria-labelledby="dossier-index-title">
          <div className="dossier-index-heading">
            <div><span>FILE DIRECTORY / 09 ENTRIES</span><h2 id="dossier-index-title">Portfolio records</h2></div>
            <span className="dossier-index-hint">PULL TO OPEN <ArrowUpRight size={13}/></span>
          </div>

          <LayoutGroup id="portfolio-dossier-files">
            <div className="dossier-workspace">
              <div className="dossier-tab-stack" role="group" aria-label="Portfolio documents">
                {DOSSIER_FILES.filter((file) => file.id !== activeFile).map((file, index) => (
                  <motion.button
                    layoutId={`dossier-file-${file.id}`}
                    layout="position"
                    transition={{ type: 'spring', stiffness: 330, damping: 29 }}
                    type="button"
                    id={`dossier-tab-${file.id}`}
                    aria-haspopup="dialog"
                    aria-expanded="false"
                    className="dossier-tab"
                    key={file.id}
                    onClick={() => setActiveFile(file.id)}
                  >
                    <span className="dossier-tab-number">{file.number}</span>
                    <strong>{file.label}</strong>
                    <span className="dossier-tab-code">FILE</span>
                    <ArrowUpRight className="dossier-tab-arrow" size={14}/>
                  </motion.button>
                ))}
              </div>

              <AnimatePresence initial={false}>
                {selectedFile && (
                  <motion.div
                    key="dossier-pull-overlay"
                    className="dossier-pull-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    onClick={() => setActiveFile(null)}
                  >
                    <motion.section
                      className="dossier-pull-sheet"
                      role="dialog"
                      aria-modal="true"
                      aria-labelledby="dossier-pulled-title"
                      initial={{ opacity: 0, y: 24, scale: 0.975 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 18, scale: 0.985 }}
                      transition={{ type: 'spring', stiffness: 280, damping: 27 }}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <motion.div
                        layoutId={`dossier-file-${selectedFile.id}`}
                        className="dossier-pull-folder"
                        transition={{ type: 'spring', stiffness: 330, damping: 29 }}
                      >
                        <span className="dossier-tab-number">{selectedFile.number}</span>
                        <strong id="dossier-pulled-title">{selectedFile.label}</strong>
                        <span className="dossier-tab-code">OPEN FILE</span>
                        <button type="button" aria-label="Return document to folder stack" onClick={() => setActiveFile(null)}>
                          <X size={16}/>
                        </button>
                      </motion.div>

                      <div className="dossier-paper dossier-pulled-paper" id="dossier-panel">
                        <motion.div
                          key={selectedFile.id}
                          className="dossier-panel-content"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, delay: 0.08 }}
                        >
                          <div className="dossier-paper-heading">
                            <div><span>DOCUMENT / {selectedFile.number}</span><h2>{selectedFile.label}</h2></div>
                            <span className="dossier-paper-stamp">EB<br/>ARCHIVE</span>
                          </div>
                          <div className="dossier-paper-rule"><span>{selectedFile.type}</span><span>ACCESS / PUBLIC</span></div>
                          <DossierContents id={selectedFile.id}/>
                          <div className="dossier-paper-footer"><span>END OF FILE / {selectedFile.number}</span><span>EISHIT BALYAN</span></div>
                        </motion.div>
                      </div>

                      <div className="dossier-pull-bottom">
                        <span>DOCUMENT EXTRACTED FROM ARCHIVE</span>
                        <button type="button" onClick={() => setActiveFile(null)}>RETURN TO FILES <ArrowUpRight size={12}/></button>
                      </div>
                    </motion.section>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </LayoutGroup>
        </section>

        <footer className="dossier-footer">
          <span>© {new Date().getFullYear()} EISHIT BALYAN</span>
          <a href={CONTACT_INFO.resume} download="Eishit_Balyan_Resume.pdf">RÉSUMÉ <ArrowUpRight size={12}/></a>
          <span>END / EB-01</span>
        </footer>
      </main>
    </div>
  )
}
