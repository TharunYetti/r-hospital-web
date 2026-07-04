import { HOSPITAL } from '../data.js'

export default function Header() {
  return (
    <header>
      <div className="wrap headbar">
        <div className="brand">
          <div className="brand-mark">R</div>
          <div className="brand-name">{HOSPITAL.name}</div>
        </div>
        <nav>
          <div className="nav-links">
            <a href="#departments">Departments</a>
            <a href="#why">Why us</a>
            <a href="#visit">Visit</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="btn btn-primary" href={HOSPITAL.phoneHref}>
            Call now
          </a>
        </nav>
      </div>
    </header>
  )
}
