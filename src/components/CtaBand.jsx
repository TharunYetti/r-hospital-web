import { HOSPITAL } from '../data.js'

export default function CtaBand() {
  return (
    <section id="contact">
      <div className="wrap">
        <div className="cta-band">
          <div>
            <h2>Something needs looking at right now?</h2>
            <p>Walk in any hour, or call ahead so we're ready for you.</p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <a className="btn btn-primary" href={HOSPITAL.phoneHref}>
              Call {HOSPITAL.phone}
            </a>
            <a
              className="btn"
              style={{ border: '1px solid rgba(250,245,236,0.4)', color: 'var(--ivory)' }}
              href={HOSPITAL.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
