import Img from './Img'
import { images } from '../data'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="mono hero-meta">Specialty coffee / Shimokitazawa, Tokyo / Est. 2019</p>
      <h1 className="hero-title" aria-label="t3ty cofee">
        <span>t3ty</span>
        <span className="hero-line2">cofee<i>.</i></span>
      </h1>
      <p className="vertical" aria-hidden="true">珈琲と、静かな時間。</p>
      <div className="hero-img" data-reveal>
        <Img src={images.hero} alt="A white cup of filter coffee on a saucer, seen from above" ratio="3/4" />
        <span className="mono tag">Fig. 01 — Kenya AA, V60</span>
      </div>
      <div className="hero-copy">
        <p>Eleven seats. One grinder dialled in every morning. Beans from small farms, roasted lightly, poured slowly.</p>
        <div className="cta-row">
          <a className="btn" href="#menu">See the menu <span aria-hidden="true">↘</span></a>
          <a className="link" href="#visit">Find us</a>
        </div>
      </div>
    </section>
  )
}
