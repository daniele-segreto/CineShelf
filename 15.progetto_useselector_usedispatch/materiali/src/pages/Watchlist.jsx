import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import MovieList from '../components/MovieList.jsx'

function Watchlist() {
  const items = useSelector((state) => state.watchlist.items)

  return (
    <>
      <h1 className="page-title">La mia watchlist ({items.length})</h1>

      {items.length === 0 ? (
        <p className="hint">
          Non hai ancora salvato nessun film. <Link to="/">Vai alla ricerca</Link>.
        </p>
      ) : (
        <MovieList movies={items} />
      )}
    </>
  )
}

export default Watchlist
