import { WHY_US } from '../data.js'

const ICONS = [
  <svg key="clock" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke="#164F4B" strokeWidth="1.6" />
    <path d="M12 7v5l3 3" stroke="#164F4B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
  <svg key="heart" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 21s-7-4.6-9.3-9.1C1.2 8.6 3 5 6.6 5c2 0 3.4 1.2 4.4 2.6C12 6.2 13.4 5 15.4 5 19 5 20.8 8.6 19.3 11.9 17 16.4 12 21 12 21z"
      stroke="#164F4B"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>,
  <svg key="grid" width="20" height="20" viewBox="0 0 24 24" fill="none">
    <rect x="4" y="4" width="16" height="16" rx="3" stroke="#164F4B" strokeWidth="1.6" />
    <path d="M8 12h8M12 8v8" stroke="#164F4B" strokeWidth="1.6" strokeLinecap="round" />
  </svg>,
]

export default function WhyUs() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Why patients come here</div>
          <h2>
            A neighbourhood hospital, built for the hours other clinics keep
            closed.
          </h2>
        </div>
        <div className="cards">
          {WHY_US.map((item, i) => (
            <div className="card" key={item.title}>
              <div className="card-icon">{ICONS[i]}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
