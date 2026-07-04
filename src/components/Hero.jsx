import { HOSPITAL } from '../data.js'
import LiveClock from './LiveClock.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="eyebrow">Gachibowli · Hyderabad</div>
          <h1>
            Care that doesn't <em>wait</em> for morning.
          </h1>
          <p className="lede">
            {HOSPITAL.name} is a 50-bed multi-specialty hospital in the heart of
            Gachibowli, open around the clock. Whether it's a 3 a.m. fever or a
            scheduled consultation, someone is here to see you.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href={HOSPITAL.phoneHref}>
              Call {HOSPITAL.phone}
            </a>
            <a
              className="btn btn-outline"
              href={HOSPITAL.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
          <div className="hero-note">
            <span className="dot"></span> Wheelchair-accessible entrance and
            parking on site
          </div>
        </div>

        <LiveClock />
      </div>
    </section>
  )
}
