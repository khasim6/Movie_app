import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { mockPopularMovies } from '../data/mockData'

function Popular() {
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadPopular = async () => {
      try {
        const response = await fetch('https://apis.ccbp.in/movies-app/popular-movies', {
          headers: { Authorization: `Bearer ${document.cookie.match(/jwt_token=([^;]+)/)?.[1] || ''}` },
        })
        const data = await response.json()
        if (response.ok) {
          setMovies(data.results || mockPopularMovies)
        } else {
          setError('Unable to load popular movies')
        }
      } catch {
        setMovies(mockPopularMovies)
      } finally {
        setLoading(false)
      }
    }

    loadPopular()
  }, [])

  if (loading) {
    return (
      <div className="loader-container" data-testid="loader">
        <BeatLoader color="#D81F26" size={15} />
      </div>
    )
  }

  if (error) {
    return (
      <div className="failure-view">
        <img src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-img.png" alt="failure view" />
        <p>{error}</p>
        <button type="button" className="primary-button" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="page movie-list-page">
      <h1>Popular</h1>
      <div className="movie-grid">
        {movies.map((movie) => (
          <button key={movie.id} type="button" className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
            <img src={movie.poster_path} alt={movie.title} />
            <p>{movie.title}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default Popular
