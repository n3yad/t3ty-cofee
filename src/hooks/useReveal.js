import { useEffect } from 'react'

// Adds .in to any [data-reveal] element once it scrolls into view.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'))
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      }),
      { threshold: 0.15 }
    )
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
}
