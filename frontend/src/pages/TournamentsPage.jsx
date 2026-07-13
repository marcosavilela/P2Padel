import { useState, useEffect } from 'react'
import axios from 'axios'
import './TournamentsPage.css'

export default function TournamentsPage() {
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    startDate: '',
    format: 'elimination',
    maxPlayers: 16
  })

  useEffect(() => {
    fetchTournaments()
  }, [])

  const fetchTournaments = async () => {
    try {
      const response = await axios.get('/api/tournaments')
      setTournaments(response.data)
      setError(null)
    } catch (err) {
      setError('Erro ao carregar torneios')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('/api/tournaments', {
        ...formData,
        startDate: new Date(formData.startDate),
        players: []
      })
      setFormData({ name: '', description: '', startDate: '', format: 'elimination', maxPlayers: 16 })
      setShowForm(false)
      fetchTournaments()
    } catch (err) {
      alert('Erro ao criar torneio')
      console.error(err)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'draft': return '#9ca3af'
      case 'ongoing': return '#fbbf24'
      case 'finished': return '#34d399'
      default: return '#9ca3af'
    }
  }

  if (loading) return <div className="loading">Carregando...</div>

  return (
    <div className="tournaments-page">
      <div className="page-header">
        <h1>Torneios</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancelar' : '+ Novo Torneio'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="tournament-form">
          <div className="form-group">
            <label>Nome</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Descrição</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Data de Início</label>
            <input
              type="datetime-local"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Formato</label>
            <select name="format" value={formData.format} onChange={handleInputChange}>
              <option value="elimination">Eliminação Direta</option>
              <option value="round-robin">Todos contra Todos</option>
              <option value="groups">Grupos</option>
            </select>
          </div>
          <div className="form-group">
            <label>Máximo de Jogadores</label>
            <input
              type="number"
              name="maxPlayers"
              value={formData.maxPlayers}
              onChange={handleInputChange}
              min="2"
            />
          </div>
          <button type="submit" className="btn-primary">Criar Torneio</button>
        </form>
      )}

      <div className="tournaments-grid">
        {tournaments.length === 0 ? (
          <p className="empty-message">Nenhum torneio cadastrado</p>
        ) : (
          tournaments.map(tournament => (
            <div key={tournament._id} className="tournament-card">
              <div className="card-header">
                <h3>{tournament.name}</h3>
                <span
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(tournament.status) }}
                >
                  {tournament.status}
                </span>
              </div>
              <p className="card-description">{tournament.description}</p>
              <div className="card-info">
                <p><strong>Formato:</strong> {tournament.format}</p>
                <p><strong>Jogadores:</strong> {tournament.players.length}/{tournament.maxPlayers}</p>
                <p><strong>Data:</strong> {new Date(tournament.startDate).toLocaleDateString()}</p>
              </div>
              <button className="btn-secondary">Ver Detalhes</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
