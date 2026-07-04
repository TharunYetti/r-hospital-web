import { HOSPITAL } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-col">
            <div className="brand-name" style={{ fontSize: 17 }}>
              {HOSPITAL.name}
            </div>
            <span>
              Multi-specialty care in Gachibowli,
              <br />
              open every hour of every day.
            </span>
          </div>
          <div className="foot-col">
            <span className="foot-label">Address</span>
            <span>
              Anjaiah Nagar, Gachibowli,
              <br />
              Hyderabad, Telangana 500084
            </span>
          </div>
          <div className="foot-col">
            <span className="foot-label">Phone</span>
            <span>
              <a href={HOSPITAL.phoneHref}>{HOSPITAL.phone}</a>
            </span>
          </div>
          <div className="foot-col">
            <span className="foot-label">Hours</span>
            <span>Open 24 hours, every day</span>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} {HOSPITAL.name}.</span>
          <span>
            Information compiled from public listings — please call to
            confirm details before visiting.
          </span>
        </div>
      </div>
    </footer>
  )
}
