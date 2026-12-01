import { useState } from 'react'

export default function Img({ src, alt, className = '', ratio = '4/5', pos = 'center' }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className={`img ${className}`} style={{ aspectRatio: ratio }}>
      {failed
        ? <div className="img-fallback" role="img" aria-label={alt} />
        : <img src={src} alt={alt} loading="lazy" style={{ objectPosition: pos }} onError={() => setFailed(true)} />}
    </figure>
  )
}
