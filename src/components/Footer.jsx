import { socials } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-big" aria-hidden="true">t3ty<br />cofee</p>
      <div className="footer-cols">
        <div>
          <h3 className="mono">Contact</h3>
          <a href="mailto:hello@t3tycofee.example">hello@t3tycofee.example</a>
          <a href="tel:+81312345678">+81 3-1234-5678</a>
        </div>
        <div>
          <h3 className="mono">Elsewhere</h3>
          {socials.map(s => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
        </div>
        <div>
          <h3 className="mono">Wholesale</h3>
          <a href="mailto:beans@t3tycofee.example">beans@t3tycofee.example</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
      <p className="mono copy">© 2026 t3ty cofee — a fictional café. 珈琲</p>
    </footer>
  )
}
