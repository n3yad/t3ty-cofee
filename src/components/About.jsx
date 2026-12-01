import Img from './Img'
import { images } from '../data'

const facts = [
  ['11', 'seats at a pine counter'],
  ['6', 'farms we buy from directly'],
  ['72h', 'maximum rest before we serve a roast'],
]

export default function About() {
  return (
    <section className="about" id="about">
      <p className="mono label">(01) About</p>
      <h2 className="about-head" data-reveal>
        A small room for <em>slow</em> coffee.
      </h2>
      <Img className="about-img" src={images.about} alt="The quiet interior of a small café with wooden tables" ratio="4/5" />
      <div className="about-body" data-reveal>
        <p>
          t3ty cofee opened in 2019 in a former tailor’s shop, three minutes from Shimokitazawa station. We wanted a place where the coffee gets the same attention as a record or a book: chosen carefully, served without noise.
        </p>
        <p>
          Every coffee on our bar comes from a producer we have met or written to. We roast in small batches on a 5 kg machine in the back, taste everything daily, and change the menu when the harvest changes.
        </p>
        <ul className="facts">
          {facts.map(([n, t]) => (
            <li key={t}><strong>{n}</strong><span>{t}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
