import { useMemo, useState } from 'react'
import { hours, address } from '../data'

// Open-now check in Tokyo time, independent of the visitor's timezone.
function useOpenNow() {
  return useMemo(() => {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Tokyo', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
    }).formatToParts(new Date())
    const get = t => parts.find(p => p.type === t).value
    const day = get('weekday')
    const mins = (+get('hour') % 24) * 60 + +get('minute')
    const today = hours.find(h => h.day === day)
    if (!today || today.time === 'Closed') return { day, open: false }
    const [a, b] = today.time.split(' – ').map(t => +t.slice(0, 2) * 60 + +t.slice(3))
    return { day, open: mins >= a && mins < b }
  }, [])
}

export default function Visit() {
  const { day, open } = useOpenNow()
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try { await navigator.clipboard.writeText(address); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch {}
  }

  return (
    <section className="visit" id="visit">
      <p className="mono label">(04) Visit</p>
      <h2 data-reveal>Kitazawa<br />2-14-8</h2>
      <div className="visit-grid">
        <div className="visit-addr">
          <p className={`status mono ${open ? 'is-open' : ''}`}><i />{open ? 'Open now' : 'Closed now'} · Tokyo time</p>
          <address>
            {address}<br />
            3 min walk from Shimokitazawa Station, south exit. Look for the green door.
          </address>
          <div className="cta-row">
            <a className="btn" href="https://maps.google.com/?q=Shimokitazawa+Station+Tokyo" target="_blank" rel="noreferrer">Open in Maps ↗</a>
            <button className="link" onClick={copy}>{copied ? 'Copied' : 'Copy address'}</button>
          </div>
        </div>
        <table className="hours">
          <caption className="mono">Opening hours</caption>
          <tbody>
            {hours.map(h => (
              <tr key={h.day} className={h.day === day ? 'today' : ''}>
                <th scope="row" className="mono">{h.day}</th>
                <td>{h.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
