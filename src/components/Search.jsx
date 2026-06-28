import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BeatLoader } from 'react-spinners'
import { HiOutlineSearch } from 'react-icons/hi'
import { mockMovies } from '../data/mockData'

function Search() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    setError('')
    setSearched(true)

    try {
      const response = await fetch(`https://apis.ccbp.in/movies-app/movies-search?search=${query}`, {
        headers: { Authorization: `Bearer ${document.cookie.match(/jwt_token=([^;]+)/)?.[1] || ''}` },
      })
      const data = await response.json()
      if (response.ok) {
        setResults(data.results || [])
      } else {
        setError('Unable to search movies')
      }
    } catch {
      setResults(mockMovies.filter((movie) => movie.title.toLowerCase().includes(query.toLowerCase())))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page search-page">
      <div className="search-bar">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search" />
        <button type="button" data-testid="searchButton" onClick={handleSearch}>
          <HiOutlineSearch size={20} />
        </button>
      </div>
      {loading ? (
        <div className="loader-container" data-testid="loader">
          <BeatLoader color="#D81F26" size={15} />
        </div>
      ) : null}
      {!loading && searched && !error && results.length === 0 ? (
        <div className="empty-state">
          <img src="https://assets.ccbp.in/frontend/react-js/movies-app/no-movies-img.png" alt="no movies" />
          <p>Your search for {query} did not find any matches.</p>
        </div>
      ) : null}
      {!loading && error ? (
        <div className="failure-view">
          <img src="https://assets.ccbp.in/frontend/react-js/movies-app/failure-img.png" alt="failure view" />
          <p>{error}</p>
          <button type="button" className="primary-button" onClick={handleSearch}>
            Try Again
          </button>
        </div>
      ) : null}
      {!loading && !error && results.length > 0 ? (
        <div className="movie-grid">
          {results.map((movie) => (
            <button key={movie.id} type="button" className="movie-card" onClick={() => navigate(`/movies/${movie.id}`)}>
              <img src={movie.poster_path} alt={movie.title} />
              <p>{movie.title}</p>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default Search
