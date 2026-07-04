import { HOSPITAL } from '../data.js'

export default function Visit() {
  return (
    <section id="visit">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Visit us</div>
          <h2>Find us in Anjaiah Nagar, Gachibowli.</h2>
        </div>
        <div className="visit-grid">
          <div>
            <div className="addr-block">
              <span className="addr-label">Address</span>
              <span className="addr-value">
                {HOSPITAL.addressLines.map((line, i) => (
                  <span key={line}>
                    {line}
                    {i < HOSPITAL.addressLines.length - 1 && <br />}
                  </span>
                ))}
              </span>
              <div className="chip-row">
                <span className="chip">Wheelchair accessible</span>
                <span className="chip">On-site parking</span>
                <span className="chip">Card &amp; UPI accepted</span>
              </div>
            </div>
            <div className="addr-block">
              <span className="addr-label">Phone</span>
              <span className="addr-value">
                <a href={HOSPITAL.phoneHref}>{HOSPITAL.phone}</a>
              </span>
            </div>
            <table className="hours-table">
              <tbody>
                <tr>
                  <td>Monday – Sunday</td>
                  <td>Open 24 hours</td>
                </tr>
                <tr>
                  <td>Emergency &amp; walk-in</td>
                  <td>Always available</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="map-card">
            <iframe
              className="map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Rajitha Hospital location"
              src={HOSPITAL.mapsEmbed}
            ></iframe>
            <div className="map-foot">
              <span>Rajitha Hospital, Gachibowli</span>
              <a
                href={HOSPITAL.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--teal-800)', fontWeight: 600 }}
              >
                Open in Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
