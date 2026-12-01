import Img from './Img'
import { images } from '../data'

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <p className="mono label light">(03) Journal</p>
      <Img className="g-wide" src={images.wide} alt="Dark roasted coffee beans spilling across a table" ratio="21/9" />
      <div className="g-row">
        <Img className="g-a" src={images.a} alt="A ceramic cup of black coffee on a wooden table" ratio="4/5" />
        <blockquote data-reveal>
          “We taste forty cups a week to sell eight. The rest is patience.”
          <cite className="mono">— Takumi Oda, head roaster</cite>
        </blockquote>
        <Img className="g-b" src={images.b} alt="Barista pouring hot water over ground coffee" ratio="1/1" />
      </div>
    </section>
  )
}
