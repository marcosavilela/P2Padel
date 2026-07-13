import { Link } from 'react-router-dom'
import './HomePage.css'

export default function HomePage() {
  return (
    <div className="home-page">
      <div className="hero">
        <h1>🎾 P2Padel</h1>
        <p>Plataforma para gerenciamento de torneios de padel</p>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>👥 Jogadores</h3>
          <p>Cadastre e gerencie os jogadores</p>
          <Link to="/players" className="card-link">Ver Jogadores →</Link>
        </div>

        <div className="feature-card">
          <h3>🏆 Torneios</h3>
          <p>Crie e organize seus torneios</p>
          <Link to="/tournaments" className="card-link">Ver Torneios →</Link>
        </div>

        <div className="feature-card">
          <h3>📊 Ranking</h3>
          <p>Acompanhe o ranking dos jogadores</p>
          <Link to="/players" className="card-link">Ver Ranking →</Link>
        </div>
      </div>
    </div>
  )
}
