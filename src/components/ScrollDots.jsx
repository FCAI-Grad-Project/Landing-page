import { useState, useEffect } from 'react'

const sections = [
  { id: 'hero',         label: 'Home'         },
  { id: 'features',    label: 'Features'     },
  { id: 'how-it-works',label: 'How It Works' },
  { id: 'benefits',    label: 'Benefits'     },
  { id: 'everything',  label: 'Everything'   },
  { id: 'download',    label: 'Download'     },
]

export default function ScrollDots() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observers = sections.map(({ id }) => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { threshold: 0.5 }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  return (
    <div className="scroll-dots">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          className={`scroll-dot${active === id ? ' active' : ''}`}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
          aria-label={label}
          title={label}
        />
      ))}
    </div>
  )
}
