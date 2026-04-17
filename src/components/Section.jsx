import { useEffect, useRef, useState } from 'react'
import './Section.css'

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

export { useInView }

export default function Section({ id, children, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <section id={id} ref={ref} className={`section ${inView ? 'visible' : ''} ${className}`}>
      {children}
    </section>
  )
}
