import { DEPARTMENTS } from '../data.js'

export default function Departments() {
  return (
    <section id="departments">
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Departments</div>
          <h2>One building, most of what you need.</h2>
          <p>
            Rajitha Hospital brings general and specialist care under one
            roof, so a single visit can usually take you from consultation to
            diagnosis.
          </p>
        </div>

        <div className="board">
          <div className="board-inner">
            <div className="board-title">— Directory —</div>
            <div className="dept-grid">
              {DEPARTMENTS.map((dept, i) => (
                <div
                  className="dept-row"
                  key={dept}
                  style={
                    i === DEPARTMENTS.length - 1 ? { borderBottom: 'none' } : undefined
                  }
                >
                  <span className="dept-num mono">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="dept-name">{dept}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
