import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Download, FileText, Mail, NotebookText, X } from 'lucide-react'
import StarBorder from '../StarBorder'
import Dither from './Dither'
import { Pixels } from '../Pixels'
import { EB_MARK } from '../../data/pixelArt'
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
        <StarBorder
          className="dossier-contact-resume"
          href={CONTACT_INFO.resume}
          download="Eishit_Balyan_Resume.pdf"
          aria-label="Download Eishit Balyan résumé PDF"
          color="#d9f99d"
          trailColor="#f4f8ec"
          duration={4}
          direction="clockwise"
          stars={2}
          trailLength={0.3}
          thickness={1}
          radius={12}
          glow={0.7}
          hover="lap"
          sparkle={false}
          clickPulse
          theme="dark"
        >
          <Download size={16} aria-hidden="true"/>
          <span>Download résumé</span>
          <ArrowUpRight size={15} aria-hidden="true"/>
        </StarBorder>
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
  const reduceMotion = useReducedMotion()
  const [activeFile, setActiveFile] = useState<DossierFileId | null>(null)
  const [showInternshipStatus, setShowInternshipStatus] = useState(false)
  const [showWriteupsPrompt, setShowWriteupsPrompt] = useState(false)
  const [showWriteupsShortcut, setShowWriteupsShortcut] = useState(false)
  const selectedFile = DOSSIER_FILES.find((file) => file.id === activeFile)

  useEffect(() => {
    if (reduceMotion) {
      setShowInternshipStatus(true)
      setShowWriteupsShortcut(true)
      return
    }

    const statusTimer = window.setTimeout(() => setShowInternshipStatus(true), 2000)
    const promptTimer = window.setTimeout(() => setShowWriteupsPrompt(true), 2800)
    const shortcutTimer = window.setTimeout(() => {
      setShowWriteupsPrompt(false)
      setShowWriteupsShortcut(true)
    }, 7800)

    return () => {
      window.clearTimeout(statusTimer)
      window.clearTimeout(promptTimer)
      window.clearTimeout(shortcutTimer)
    }
  }, [reduceMotion])

  useEffect(() => {
    if (!activeFile) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveFile(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeFile])

  return (
    <LayoutGroup id="dossier-availability-notes">
      <div className="mobile-portfolio dossier-portfolio">
      <div className="dossier-dither-background" aria-hidden="true">
        <Dither
          waveColor="#bcbcbc"
          backgroundColor="#0b0b0c"
          ditherMode="bayer"
          colorNum={4}
          pixelSize={2}
          waveSpeed={0.05}
          waveFrequency={3}
          waveAmplitude={0.3}
          mouseEffect="erase"
          mouseRadius={0.3}
          palette={[]}
          scale={1}
          contrast={1}
          brightness={0}
          mouseStrength={1}
          trail={0.5}
          enableMouseInteraction
          clickRipple
          intro
          disableAnimation={false}
          dpr={1.5}
          className="dossier-dither-canvas"
        />
      </div>
      {(showWriteupsPrompt || showWriteupsShortcut) && (
        <motion.a
          href="/docs/"
          aria-label="Read my write-ups"
          title="Read my write-ups"
          target="_top"
          className="dossier-floating-notes-prompt"
          initial={reduceMotion ? false : {
            opacity: 0,
            x: -18,
            width: 190,
            height: 48,
            paddingLeft: 14,
            paddingRight: 14,
            gap: 9,
          }}
          animate={{
            opacity: 1,
            x: 0,
            width: showWriteupsShortcut ? 48 : 190,
            height: 48,
            paddingLeft: showWriteupsShortcut ? 0 : 14,
            paddingRight: showWriteupsShortcut ? 0 : 14,
            gap: showWriteupsShortcut ? 0 : 9,
          }}
          transition={reduceMotion
            ? { duration: 0.01 }
            : { type: 'spring', stiffness: 330, damping: 27, mass: 0.78 }}
        >
          <NotebookText size={19} strokeWidth={1.8} aria-hidden="true"/>
          <motion.span
            className="dossier-floating-notes-label"
            animate={{
              width: showWriteupsShortcut ? 0 : 104,
              opacity: showWriteupsShortcut ? 0 : 1,
            }}
            transition={{ duration: reduceMotion ? 0.01 : 0.28, ease: 'easeInOut' }}
          >
            Read My Write-ups
          </motion.span>
          <motion.span
            className="dossier-floating-notes-arrow"
            animate={{
              width: showWriteupsShortcut ? 0 : 14,
              opacity: showWriteupsShortcut ? 0 : 1,
            }}
            transition={{ duration: reduceMotion ? 0.01 : 0.2, ease: 'easeInOut' }}
          >
            <ArrowUpRight size={14} aria-hidden="true"/>
          </motion.span>
        </motion.a>
      )}

      <header className="dossier-header">
        <a className="dossier-wordmark" href="/" aria-label="Return to desktop portfolio"><Pixels rows={EB_MARK} className="dossier-wordmark-mark" title={CONTACT_INFO.name} /><strong>EISHIT / ARCHIVE</strong></a>
      </header>

      <main className="dossier-main">
        <div className="dossier-topline"><span>PERSONAL PORTFOLIO / CLASSIFIED INDEX</span><span>NO. 001—009</span></div>

        <motion.section className="dossier-profile" aria-labelledby="dossier-name"
          initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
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
              <AnimatePresence initial={false}>
                {showInternshipStatus && (
                  <motion.div
                    className="dossier-status"
                    initial={reduceMotion ? false : { opacity: 0, y: 9, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82, y: -4 }}
                    transition={reduceMotion
                      ? { duration: 0.1 }
                      : { type: 'spring', stiffness: 330, damping: 25, mass: 0.75 }}
                  >
                    {CONTACT_INFO.status.toUpperCase()}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="dossier-profile-footer">
            <span><small>BASE</small><strong>{CONTACT_INFO.location}</strong></span>
            <span><small>INSTITUTE</small><strong>JIIT / NOIDA</strong></span>
            <span><small>DISCIPLINE</small><strong>CS / CYBER</strong></span>
          </div>
        </motion.section>

        <StarBorder
          className="dossier-featured-resume"
          href={CONTACT_INFO.resume}
          download="Eishit_Balyan_Resume.pdf"
          aria-label="Download Eishit Balyan résumé PDF"
          color="#d9f99d"
          trailColor="#f4f8ec"
          duration={4}
          direction="clockwise"
          stars={2}
          trailLength={0.3}
          thickness={1}
          radius={12}
          glow={0.7}
          hover="lap"
          sparkle={false}
          clickPulse
          theme="dark"
        >
          <Download size={15} aria-hidden="true"/>
          Download résumé
          <ArrowUpRight size={14} aria-hidden="true"/>
        </StarBorder>

        <section className="dossier-index" aria-labelledby="dossier-index-title">
          <motion.div
            className="dossier-index-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 13 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: reduceMotion ? 0 : 0.16 }}
          >
            <div><span>FILE DIRECTORY / 09 ENTRIES</span><h2 id="dossier-index-title">Portfolio records</h2></div>
            <span className="dossier-index-hint">SELECT A FILE <ArrowUpRight size={13}/></span>
          </motion.div>

          <LayoutGroup id="portfolio-dossier-files">
            <div className="dossier-workspace">
              <AnimatePresence initial={false}>
                {selectedFile && (
                  <motion.section
                    key="dossier-inline-document"
                    className="dossier-inline-document"
                    id="dossier-panel"
                    aria-labelledby="dossier-open-file-title"
                    initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0, y: 34, scaleY: 0.94 }}
                    animate={{ height: 'auto', opacity: 1, y: 0, scaleY: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0, y: 20, scaleY: 0.97 }}
                    transition={reduceMotion
                      ? { duration: 0.12 }
                      : {
                          height: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.26, delay: 0.04 },
                          y: { type: 'spring', stiffness: 265, damping: 25, mass: 0.82 },
                          scaleY: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
                        }}
                    style={{ transformOrigin: 'bottom center' }}
                  >
                    <motion.div
                      layoutId={`dossier-file-${selectedFile.id}`}
                      className="dossier-inline-file-tab"
                      transition={reduceMotion
                        ? { duration: 0.1 }
                        : { type: 'spring', stiffness: 430, damping: 31, mass: 0.78 }}
                    >
                      <span className="dossier-tab-number">{selectedFile.number}</span>
                      <strong id="dossier-open-file-title">{selectedFile.label}</strong>
                      <span className="dossier-tab-code">OPEN FILE</span>
                      <button type="button" aria-label="Return document to folder stack" onClick={() => setActiveFile(null)}>
                        <X size={15}/>
                      </button>
                    </motion.div>

                    <motion.div
                      className="dossier-inline-paper"
                      initial={reduceMotion ? false : { clipPath: 'inset(0 0 100% 0)', opacity: 0, y: 10, scaleY: 0.985 }}
                      animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0, scaleY: 1 }}
                      transition={reduceMotion
                        ? { duration: 0.12 }
                        : {
                            clipPath: { duration: 0.58, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
                            opacity: { duration: 0.25, delay: 0.16 },
                            y: { duration: 0.48, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
                            scaleY: { duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] },
                          }}
                      style={{ transformOrigin: 'top center' }}
                    >
                      <motion.div
                        key={selectedFile.id}
                        className="dossier-panel-content"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, delay: reduceMotion ? 0 : 0.34 }}
                      >
                        <div className="dossier-paper-heading">
                          <div><span>DOCUMENT / {selectedFile.number}</span><h2>{selectedFile.label}</h2></div>
                          <span className="dossier-paper-stamp">EB<br/>ARCHIVE</span>
                        </div>
                        <div className="dossier-paper-rule"><span>{selectedFile.type}</span><span>ACCESS / PUBLIC</span></div>
                        <DossierContents id={selectedFile.id}/>
                        <div className="dossier-paper-footer"><span>END OF FILE / {selectedFile.number}</span><span>EISHIT BALYAN</span></div>
                      </motion.div>
                    </motion.div>
                    <div className="dossier-inline-footer">
                      <span>FILE OPEN / {selectedFile.number}</span>
                      <button type="button" onClick={() => setActiveFile(null)}>RETURN TO STACK <ArrowUpRight size={12}/></button>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>

              <div className="dossier-tab-stack" role="group" aria-label="Portfolio documents">
                {DOSSIER_FILES.filter((file) => file.id !== activeFile).map((file, index) => (
                  <motion.button
                    layoutId={`dossier-file-${file.id}`}
                    layout="position"
                    initial={reduceMotion ? false : { opacity: 0, y: 16, x: index % 2 === 0 ? -13 : 13, rotateX: 5 }}
                    animate={{ opacity: 1, y: 0, x: 0, rotateX: 0 }}
                    transition={reduceMotion
                      ? { duration: 0.1 }
                      : {
                          opacity: { duration: 0.34, delay: 0.22 + index * 0.055 },
                          y: { type: 'spring', stiffness: 360, damping: 28, delay: 0.16 + index * 0.055 },
                          x: { type: 'spring', stiffness: 360, damping: 28, delay: 0.16 + index * 0.055 },
                          rotateX: { duration: 0.42, delay: 0.16 + index * 0.055 },
                          layout: { type: 'spring', stiffness: 390, damping: 32 },
                        }}
                    whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                    type="button"
                    id={`dossier-tab-${file.id}`}
                    aria-controls="dossier-panel"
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
            </div>
          </LayoutGroup>
        </section>

        <footer className="dossier-footer">
          <div className="dossier-footer-meta">
            <span>© {new Date().getFullYear()} EISHIT BALYAN</span>
            <span>END / EB-01</span>
          </div>

        </footer>
      </main>
      </div>
    </LayoutGroup>
  )
}
