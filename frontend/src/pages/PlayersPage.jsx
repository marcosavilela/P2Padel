import { useState, useEffect } from 'react'
import axios from 'axios'
import './PlayersPage.css'

export default function PlayersPage() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    level: 'intermediario'
  })

  useEffect(() => {
    fetchPlayers()
  }, [])

  const fetchPlayers = async () => {
    try {
      const response = await axios.get('/api/players')
      setPlayers(response.data)
      setError(null)
    } catch (err) {
      setError('Erro ao carregar jogadores')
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
      await axios.post('/api/players', formData)
      setFormData({ name: '', email: '', phone: '', level: 'intermediario' })
      setShowForm(false)
      fetchPlayers()
    } catch (err) {
      alert('Erro ao criar jogador')
      console.error(err)
    }
  }

  const handleDelete = async (id) => {
    if (confirm('Tem certeza que deseja deletar este jogador?')) {
      try {
        await axios.delete(`/api/players/${id}`)
        fetchPlayers()
      } catch (err) {
        alert('Erro ao deletar jogador')
        console.error(err)
      }
    }
  }

  if (loading) return <div className="loading">Carregando...</div>

  return (
    <div className="players-page">
      <div className="page-header">
        <h1>Jogadores</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancelar' : '+ Novo Jogador'}
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} className="player-form">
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
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Telefone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-group">
            <label>Nível</label>
            <select name="level" value={formData.level} onChange={handleInputChange}>
              <option value="iniciante">Iniciante</option>
              <option value="intermediario">Intermediário</option>
              <option value="avancado">Avançado</option>
              <option value="profissional">Profissional</option>
            </select>
          </div>
          <button type="submit" className="btn-primary">Criar Jogador</button>
        </form>
      )}

      <div className="players-list">
        {players.length === 0 ? (
          <p className="empty-message">Nenhum jogador cadastrado</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Nível</th>
                <th>Vitórias</th>
                <th>Derrotas</th>
                <th>Ranking</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {players.map(player => (
                <tr key={player._id}>
                  <td>{player.name}</td>
                  <td>{player.email}</td>
                  <td>
                    <span className={`level-badge level-${player.level}`}>
                      {player.level}
                    </span>
                  </td>
                  <td>{player.wins}</td>
                  <td>{player.losses}</td>
                  <td>{player.ranking || '-'}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(player._id)}
                      className="btn-danger btn-small"
                    >
                      Deletar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
