import { useEffect, useState } from 'react'

function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(id)
  }, [intervalMs])
  return now
}

export default function LiveClock() {
  const now = useNow()
  const h = now.getHours()
  const m = now.getMinutes()
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 === 0 ? 12 : h % 12
  const timeLabel = `${h12}:${String(m).padStart(2, '0')} ${ampm}`

  const minDeg = (m / 60) * 360
  const hourDeg = ((h % 12) / 12) * 360 + (m / 60) * 30

  return (
    <div className="clock-card">
      <div className="clock-top">
        <div className="clock-label">Hospital hours</div>
        <div className="clock-status">Open now</div>
      </div>
      <div className="clock-face-row">
        <svg className="clockface" width="76" height="76" viewBox="0 0 76 76" fill="none">
          <circle cx="38" cy="38" r="36" stroke="#D6E4DA" strokeWidth="1.5" opacity="0.35" />
          <circle cx="38" cy="38" r="2" fill="#DE9A3C" />
          <line
            x1="38" y1="38" x2="38" y2="20"
            stroke="#FAF5EC" strokeWidth="3" strokeLinecap="round"
            transform={`rotate(${hourDeg} 38 38)`}
          />
          <line
            x1="38" y1="38" x2="52" y2="38"
            stroke="#DE9A3C" strokeWidth="2.4" strokeLinecap="round"
            transform={`rotate(${minDeg} 38 38)`}
          />
          <g stroke="#D6E4DA" strokeWidth="1.2" opacity="0.5">
            <line x1="38" y1="6" x2="38" y2="10" />
            <line x1="38" y1="66" x2="38" y2="70" />
            <line x1="6" y1="38" x2="10" y2="38" />
            <line x1="66" y1="38" x2="70" y2="38" />
          </g>
        </svg>
        <div>
          <div className="clock-time mono">{timeLabel}</div>
          <div className="clock-sub">
            It's this time right now —<br />and we're still open.
          </div>
        </div>
      </div>
      <div className="clock-divider"></div>
      <div className="clock-stats">
        <div className="cstat">
          <b>24 / 7</b>
          <span>EVERY DAY</span>
        </div>
        <div className="cstat">
          <b>50</b>
          <span>BEDS</span>
        </div>
        <div className="cstat">
          <b>10+</b>
          <span>SPECIALTIES</span>
        </div>
      </div>
    </div>
  )
}
