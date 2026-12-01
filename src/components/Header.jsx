import { useEffect, useState } from 'react'
import { nav } from '../data'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header className={`header ${solid ? 'solid' : ''} ${open ? 'open' : ''}`}>
      <a href="#top" className="logo" onClick={() => setOpen(false)}>t3ty cofee</a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(o => !o)}>
        <span className="mono">{open ? 'Close' : 'Menu'}</span>
      </button>
      <nav id="nav" aria-label="Primary">
        {nav.map(n => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
      </nav>
    </header>
  )
}
