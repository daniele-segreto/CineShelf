import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import './Navbar.css'

function Navbar() {
  const count = useSelector((state) => state.watchlist.items.length)

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand">
        CineShelf
      </NavLink>
      <nav className="navbar__links">
        <NavLink to="/" end className="navbar__link">
          Cerca
        </NavLink>
        <NavLink to="/watchlist" className="navbar__link">
          Watchlist <span className="navbar__badge">{count}</span>
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar
