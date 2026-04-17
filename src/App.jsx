import { useEffect, useRef, useState } from 'react'
import hiteshImg from './assets/hitesh.jpeg'
import resumePDF from './assets/IMG-20260416-WA0034.pdf'
import './App.css'

const roles = [
  'Import-Export Enthusiast',
  'Logistics Learner',
  'Marketing Professional',
  'Quick Learner',
]

const skills = [
  { name: 'MS Excel', level: 60 },
  { name: 'Communication', level: 80 },
  { name: 'Marketing', level: 70 },
  { name: 'Computer Basics', level: 65 },
  { name: 'Team Work', level: 85 },
  { name: 'Quick Learning', level: 90 },
]

const languages = ['Hindi', 'Gujarati', 'Basic English']

const strengths = [
  { icon: '🎯', text: 'Willingness to learn new skills' },
  { icon: '🤝', text: 'Honest and dedicated' },
  { icon: '👥', text: 'Good team player' },
]

function useTyping(words) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [typing, setTyping] = useState(true)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    const current = words[wordIdx]
    let timeout
    if (typing) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => setCharIdx(c => c + 1), 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => setCharIdx(c => c - 1), 45)
      } else {
        setWordIdx(i => (i + 1) % words.length)
        setTyping(true)
      }
    }
    setDisplay(current.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, typing, wordIdx, words])

  return display
}

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, inView]
}

function Section({ id, children, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <section id={id} ref={ref} className={`section ${inView ? 'visible' : ''} ${className}`}>
      {children}
    </section>
  )
}

function SkillBar({ name, level, inView }) {
  return (
    <div className="skill-item">
      <div className="skill-label">
        <span>{name}</span>
        <span>{level}%</span>
      </div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: inView ? `${level}%` : '0%' }} />
      </div>
    </div>
  )
}

export default function App() {
  const [skillsRef, skillsInView] = useInView()
  const [menuOpen, setMenuOpen] = useState(false)
  const typedRole = useTyping(roles)

  const navLinks = ['About', 'Education', 'Experience', 'Skills', 'Contact']

  return (
    <div className="portfolio">
      {/* NAV */}
      <nav className="navbar">
        <div className="nav-brand">HM<span>.</span></div>
        <button className="hamburger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(l => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{l}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* HERO */}
      <section className="hero" id="about">
        <div className="hero-bg">
          <div className="blob blob1" />
          <div className="blob blob2" />
          <div className="particles">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="particle" style={{ '--i': i }} />
            ))}
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">
              {'Hitesh Modi'.split('').map((ch, i) => (
                <span key={i} className="char" style={{ '--d': `${i * 0.05}s` }}>
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
            </h1>
            <p className="hero-role">
              I am into <span className="typed-text">{typedRole}</span><span className="cursor">|</span>
            </p>
            <p className="hero-location">📍 Ahmedabad, Gujarat</p>
            <div className="hero-btns">
              <a href="#contact" className="btn btn-primary">Contact Me</a>
              <a href="#skills" className="btn btn-outline">View Skills</a>
              <a href={resumePDF} target="_blank" rel="noreferrer" className="btn btn-resume-view">
                👁️ View Resume
              </a>
              <a href={resumePDF} download="Hitesh_Modi_Resume.pdf" className="btn btn-resume-dl">
                ⬇️ Download Resume
              </a>
            </div>
          </div>
          <div className="hero-img-wrap">
            <div className="img-ring" />
            <div className="img-ring ring2" />
            <img src={hiteshImg} alt="Hitesh Modi" className="hero-img" />
          </div>
        </div>
        <div className="scroll-down">
          <span />
        </div>
      </section>

      {/* OBJECTIVE */}
      <Section id="objective">
        <div className="section-tag">Career Objective</div>
        <h2 className="section-title">My Goal</h2>
        <p className="objective-text">
          I am a motivated fresher seeking an opportunity in the <strong>import-export or logistics</strong> field,
          where I can apply my knowledge, grow professionally, and contribute to the company's success.
        </p>
      </Section>

      {/* EDUCATION */}
      <Section id="education">
        <div className="section-tag">Education</div>
        <h2 className="section-title">Academic Background</h2>
        <div className="timeline">
          <div className="timeline-item">
            <div className="tl-dot" />
            <div className="tl-card">
              <span className="tl-year">Completed</span>
              <h3>12th Science</h3>
              <p>Higher Secondary Education — Science Stream</p>
            </div>
          </div>
          <div className="timeline-item">
            <div className="tl-dot active" />
            <div className="tl-card active">
              <span className="tl-year">Ongoing</span>
              <h3>B.Sc. Chemistry — 1st Year</h3>
              <p>K. K. Shah Science College, Maninagar</p>
            </div>
          </div>
        </div>
      </Section>

      {/* EXPERIENCE */}
      <Section id="experience">
        <div className="section-tag">Experience</div>
        <h2 className="section-title">Work Experience</h2>
        <div className="exp-list-wrap">

          <div className="exp-card">
            <div className="exp-icon">🔩</div>
            <div className="exp-info">
              <h3>A.K Star Hardware</h3>
              <span className="exp-duration">Marketing Executive</span>
              <ul className="exp-list">
                <li>Hardware products ki marketing aur sales mein actively kaam kiya</li>
                <li>Customers ke saath direct interaction karke unki zaroorat samjhi</li>
                <li>Product promotion ke liye effective strategies implement ki</li>
              </ul>
            </div>
          </div>

          <div className="exp-card">
            <div className="exp-icon">🏪</div>
            <div className="exp-info">
              <h3>Mahalakshmi Hardware</h3>
              <span className="exp-duration">Marketing & Sales</span>
              <ul className="exp-list">
                <li>Hardware products ke liye marketing campaigns mein sahyog kiya</li>
                <li>New customers acquire karne mein team ko support kiya</li>
                <li>Stock management aur customer follow-up ka kaam sambhala</li>
              </ul>
            </div>
          </div>

          <div className="exp-card">
            <div className="exp-icon">🛠️</div>
            <div className="exp-info">
              <h3>Shree Ganesh Hardware</h3>
              <span className="exp-duration">Field Marketing</span>
              <ul className="exp-list">
                <li>Field visits karke local market mein brand awareness badhaya</li>
                <li>Dealers aur retailers ke saath strong relations banaye</li>
                <li>Sales targets achieve karne mein team ka saath diya</li>
              </ul>
            </div>
          </div>

        </div>
      </Section>

      {/* SKILLS */}
      <Section id="skills">
        <div className="section-tag">Skills</div>
        <h2 className="section-title">My Skills</h2>
        <div className="skills-grid" ref={skillsRef}>
          {skills.map(s => (
            <SkillBar key={s.name} name={s.name} level={s.level} inView={skillsInView} />
          ))}
        </div>

        <div className="lang-strength-row">
          <div className="lang-box">
            <h3>Languages</h3>
            <div className="lang-tags">
              {languages.map(l => <span key={l} className="tag">{l}</span>)}
            </div>
          </div>
          <div className="strength-box">
            <h3>Strengths</h3>
            <ul className="strength-list">
              {strengths.map(s => (
                <li key={s.text}><span className="str-icon">{s.icon}</span>{s.text}</li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact">
        <div className="section-tag">Contact</div>
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-layout">
          {/* Info cards */}
          <div className="contact-info">
            <a href="tel:7203007780" className="contact-card">
              <span className="cc-icon">📞</span>
              <div>
                <span className="cc-label">Phone</span>
                <span className="cc-value">+91 7203007780</span>
              </div>
            </a>
            <a href="mailto:mvmodi.2021@gmail.com" className="contact-card">
              <span className="cc-icon">✉️</span>
              <div>
                <span className="cc-label">Email</span>
                <span className="cc-value">mvmodi.2021@gmail.com</span>
              </div>
            </a>
            <div className="contact-card">
              <span className="cc-icon">📍</span>
              <div>
                <span className="cc-label">Location</span>
                <span className="cc-value">Ahmedabad, Gujarat</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="contact-form" onSubmit={e => { e.preventDefault(); alert('Message sent! I will get back to you soon.') }}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cf-name">Your Name</label>
                <input id="cf-name" type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label htmlFor="cf-email">Email Address</label>
                <input id="cf-email" type="email" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="cf-subject">Subject</label>
              <input id="cf-subject" type="text" placeholder="How can I help you?" required />
            </div>
            <div className="form-group">
              <label htmlFor="cf-msg">Message</label>
              <textarea id="cf-msg" rows="5" placeholder="Write your message here..." required />
            </div>
            <button type="submit" className="btn btn-primary form-btn">Send Message ✉️</button>
          </form>
        </div>

        <p className="declaration">
          <em>I hereby declare that all the information given above is true to the best of my knowledge.</em>
        </p>
      </Section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-brand">HM<span>.</span></div>
          <p className="footer-copy">© 2025 Hitesh Modi. All rights reserved.</p>
          <p className="footer-credit">Designed &amp; Developed by <span>Mr. Happy</span> 💜</p>
        </div>
      </footer>
    </div>
  )
}
