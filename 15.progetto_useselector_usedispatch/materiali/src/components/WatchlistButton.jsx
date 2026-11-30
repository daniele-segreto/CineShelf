import { useDispatch, useSelector } from 'react-redux'
import { addMovie, removeMovie } from '../store/watchlistSlice.js'
import './WatchlistButton.css'

function WatchlistButton({ movie }) {
  const dispatch = useDispatch()

  // useSelector legge un pezzo dello store; il componente si ri-renderizza
  // solo quando il valore restituito cambia (qui: true/false)
  const isSaved = useSelector((state) =>
    state.watchlist.items.some((item) => item.imdbID === movie.imdbID),
  )

  function handleClick() {
    if (isSaved) {
      dispatch(removeMovie(movie.imdbID))
    } else {
      // Salviamo solo i campi che servono alla card, cosi' un film aggiunto
      // dalla pagina di dettaglio ha la stessa forma di uno aggiunto dalla ricerca
      const { imdbID, Title, Year, Type, Poster } = movie
      dispatch(addMovie({ imdbID, Title, Year, Type, Poster }))
    }
  }

  return (
    <button
      type="button"
      className={isSaved ? 'watchlist-button watchlist-button--saved' : 'watchlist-button'}
      onClick={handleClick}
    >
      {isSaved ? 'Rimuovi dalla watchlist' : 'Aggiungi alla watchlist'}
    </button>
  )
}

export default WatchlistButton
