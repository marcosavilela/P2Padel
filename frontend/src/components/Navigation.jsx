import { Link } from 'react-router-dom'
import './Navigation.css'

export default function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🎾 P2Padel
        </Link>
        <ul className="nav-menu">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/players" className="nav-link">Jogadores</Link></li>
          <li><Link to="/tournaments" className="nav-link">Torneios</Link></li>
        </ul>
      </div>
    </nav>
  )
}
