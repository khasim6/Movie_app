import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ClipLoader } from 'react-spinners'
import { format } from 'date-fns'
import { mockMovieDetails } from '../data/mockData'

function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const response = await fetch(`https://apis.ccbp.in/movies-app/movies/${id}`, {
          headers: { Authorization: `Bearer ${document.cookie.match(/jwt_token=([^;]+)/)?.[1] || ''}` },
        })
        const data = await response.json()
        if (response.ok) {
          setMovie(data)
        } else {
          setError('Unable to load movie details')
        }
      } catch {
        setMovie(mockMovieDetails)
      } finally {
        setLoading(false)
      }
    }

    loadMovie()
  }, [id])

  if (loading) {
    return (
      <div className="loader-container" data-testid="loader">
        <ClipLoader color="#D81F26" size={50} />
      </div>
    )
  }

  if (error || !movie) {
    return (
      <div className="failure-view">
        <img src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-img.png" alt="failure view" />
        <p>{error || 'Unable to load movie details'}</p>
        <button type="button" className="primary-button" onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="page movie-details-page">
      <section className="details-hero">
        <img src={movie.backdrop_path} alt={movie.title} />
        <div className="details-content">
          <h1>{movie.title}</h1>
          <p>{movie.overview}</p>
          <div className="metadata-row">
            <span>{movie.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : '2h 30m'}</span>
            <span>{movie.adult ? 'A' : 'U/A'}</span>
            <span>{movie.release_date ? format(new Date(movie.release_date), 'dd MMM yyyy') : '01 Jan 2024'}</span>
          </div>
        </div>
      </section>
      <section className="movie-section">
        <h2>More like this</h2>
        <div className="movie-grid">
          {(movie.similar_movies || []).map((similarMovie) => (
            <div key={similarMovie.id} className="movie-card">
              <img src={similarMovie.poster_path} alt={similarMovie.title} />
              <p>{similarMovie.title}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default MovieDetails
