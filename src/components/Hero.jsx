import { useEffect, useState } from 'react'
import hiteshImg from '../assets/hitesh.jpeg'
import resumePDF from '../assets/IMG-20260416-WA0034.pdf'
import './Hero.css'

const roles = [
  'Import-Export Enthusiast',
  'Logistics Learner',
  'Marketing Professional',
  'Quick Learner',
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

export default function Hero() {
  const typedRole = useTyping(roles)

  return (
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

      <div className="scroll-down"><span /></div>
    </section>
  )
}
