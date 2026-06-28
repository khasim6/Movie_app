import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { mockMovies, mockPopularMovies } from '../data/mockData'

function Home() {
  const navigate = useNavigate()
  const [originals, setOriginals] = useState([])
  const [trending, setTrending] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const [trendingResponse, originalsResponse] = await Promise.all([
          fetch('https://apis.ccbp.in/movies-app/trending-movies', { headers: { Authorization: `Bearer ${document.cookie.match(/jwt_token=([^;]+)/)?.[1] || ''}` } }),
          fetch('https://apis.ccbp.in/movies-app/originals', { headers: { Authorization: `Bearer ${document.cookie.match(/jwt_token=([^;]+)/)?.[1] || ''}` } }),
        ])

        const [trendingData, originalsData] = await Promise.all([
          trendingResponse.json(),
          originalsResponse.json(),
        ])

        setTrending(trendingData.results || trendingData.results || mockMovies)
        setOriginals(originalsData.results || originalsData.results || mockPopularMovies)
      } catch {
        setTrending(mockMovies)
        setOriginals(mockPopularMovies)
      } finally {
        setLoading(false)
      }
    }

    loadMovies()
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

  const featuredMovie = originals[0] || mockMovies[0]

  return (
    <div className="page home-page">
      <section className="hero-banner">
        <img src={featuredMovie.backdrop_path} alt={featuredMovie.title} />
        <div className="hero-content">
          <h1>{featuredMovie.title}</h1>
          <p>{featuredMovie.overview}</p>
        </div>
      </section>
      <section className="movie-section">
        <h2>Trending Now</h2>
        <div className="movie-grid">
          {trending.map((movie) => (
            <button key={movie.id} type="button" className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
              <img src={movie.poster_path} alt={movie.title} />
              <p>{movie.title}</p>
            </button>
          ))}
        </div>
      </section>
      <section className="movie-section">
        <h2>Originals</h2>
        <div className="movie-grid">
          {originals.map((movie) => (
            <button key={movie.id} type="button" className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
              <img src={movie.poster_path} alt={movie.title} />
              <p>{movie.title}</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
