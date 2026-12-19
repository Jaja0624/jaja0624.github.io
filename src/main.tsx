import { useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig, motion, useInView } from 'motion/react'
import { FaFileLines, FaGithub, FaLinkedin } from 'react-icons/fa6'
import { AnimatedName, Reveal, ScrollProgress, Tilt } from './motion'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/instrument-sans'
import './styles.css'
import { IntroEditor } from './IntroEditor'
import { jobs, links, projects, skills } from './content'

const images = import.meta.glob<string>('../public/images/*.webp', { eager: true, query: '?url', import: 'default' })

const icons: Record<string, typeof FaGithub> = { GitHub: FaGithub, LinkedIn: FaLinkedin, Resume: FaFileLines }

function Links() {
  return (
    <ul className="links">
      {links.map((l) => {
        const Icon = icons[l.label]
        return (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noreferrer">
              <Icon aria-hidden="true" />
              <span>{l.label}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Footer() {
  const ref = useRef<HTMLElement>(null)
  // Lights up once the visitor has scrolled to the end of the page
  const lit = useInView(ref, { amount: 0.9 })
  return (
    <footer ref={ref} className={lit ? 'lit' : undefined}>
      <p><span>Get in touch</span></p>
      <Links />
    </footer>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgress />
      <header>
        <div className="identity">
          <img className="avatar" src={images['../public/images/me.webp']} alt="Jackson Situ" width={128} height={128} />
          <AnimatedName text="Jackson Situ" />
        </div>
        <Links />
      </header>
      <main>
        <Reveal delay={0.6}><IntroEditor /></Reveal>

        <section>
          <h2>Experience</h2>
          {jobs.map((job) => (
            <Reveal key={job.company}><article className="job">
              <div>
                <h3>{job.company}</h3>
                <p className="role">{job.role}</p>
                <p className="meta">{job.period}</p>
                <p className="meta">{job.location}</p>
                <p className="meta stack">{job.stack}</p>
              </div>
              <div>
                <p className="story">{job.story}</p>
                <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article></Reveal>
          ))}
          <div className="education">
            <motion.img
              src={images['../public/images/sfu.webp']}
              alt="SFU logo"
              width={120}
              height={60}
              initial={{ opacity: 0, x: -28, rotate: -12 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              whileHover={{ scale: 1.08, rotate: -4 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 220, damping: 14 }}
            />
            <p>
              <strong>Simon Fraser University</strong>
              B.S. in Computer Science <span>2018 – 2022</span>
            </p>
          </div>
        </section>

        <section>
          <h2>Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <Reveal key={p.name} className={p.gallery ? 'wide' : undefined}><article>
                {p.gallery && (
                  <div className="gallery" tabIndex={0} role="group" aria-label={`${p.name} screenshots`}>
                    {p.gallery.map((name, i) => (
                      <img key={name} src={images[`../public/images/${name}.webp`]} alt={`${p.name} screenshot ${i + 1}`} />
                    ))}
                  </div>
                )}
                {p.image && <Tilt><img src={images[`../public/images/${p.image}.webp`]} alt={`Screenshot of ${p.name}`} /></Tilt>}
                <h3>{p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.name}</a> : p.name} <span>{p.year}</span></h3>
                <p>{p.text}</p>
                {p.points && <ul>{p.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>}
                <p className="meta">{p.stack}</p>
              </article></Reveal>
            ))}
          </div>
        </section>

        <section className="skills">
          <h2>Skills</h2>
          <dl>
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Footer />
    </MotionConfig>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
