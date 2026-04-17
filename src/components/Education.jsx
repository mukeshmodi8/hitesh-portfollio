import Section from './Section'
import './Education.css'

const eduData = [
  {
    year: '1 – 10',
    status: 'Completed',
    title: 'Primary & Secondary Education',
    subtitle: 'Class 1 to 10',
    school: 'Government School, Paldi',
    icon: '🏫',
    active: false,
  },
  {
    year: '11 – 12',
    status: 'Completed',
    title: 'Higher Secondary — Science',
    subtitle: 'Class 11 & 12 (Science Stream)',
    school: 'BDSV School of Science, Patan',
    icon: '🔬',
    active: false,
  },
  {
    year: '2025 – Ongoing',
    status: 'Ongoing',
    title: 'B.Sc. Chemistry — 1st Year',
    subtitle: 'Bachelor of Science in Chemistry',
    school: 'K.K. Shah Science College, Maninagar',
    icon: '⚗️',
    active: true,
  },
]

export default function Education() {
  return (
    <Section id="education">
      <div className="section-tag">Education</div>
      <h2 className="section-title">Academic Background</h2>
      <div className="edu-timeline">
        {eduData.map((edu, i) => (
          <div className="edu-item" key={i}>
            <div className={`edu-dot ${edu.active ? 'active' : ''}`}>
              <span>{edu.icon}</span>
            </div>
            <div className={`edu-card ${edu.active ? 'active' : ''}`}>
              <div className="edu-card-top">
                <span className={`edu-badge ${edu.active ? 'badge-active' : ''}`}>
                  {edu.status}
                </span>
                <span className="edu-year">{edu.year}</span>
              </div>
              <h3>{edu.title}</h3>
              <p className="edu-sub">{edu.subtitle}</p>
              <p className="edu-school">📍 {edu.school}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
