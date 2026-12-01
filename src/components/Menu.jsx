import { useState } from 'react'
import { menu, categories } from '../data'

const yen = n => `¥${n.toLocaleString('en-US')}`

export default function Menu() {
  const [cat, setCat] = useState('All')
  const items = cat === 'All' ? menu : menu.filter(m => m.cat === cat)

  return (
    <section className="menu" id="menu">
      <div className="menu-top">
        <p className="mono label">(02) Menu</p>
        <h2 data-reveal>On the bar<br />this season</h2>
        <div className="filters" role="tablist" aria-label="Menu categories">
          {categories.map(c => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <ul className="rows">
        {items.map(m => (
          <li key={m.no} className="row">
            <span className="mono no">{m.no}</span>
            <h3>{m.name}</h3>
            <p>{m.notes}</p>
            <span className="mono price">{yen(m.price)}</span>
          </li>
        ))}
      </ul>
      <p className="mono menu-note">Prices include tax. Whole beans 100 g / 1,800 – 2,600 yen, ask at the counter.</p>
    </section>
  )
}
