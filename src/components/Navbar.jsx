/**
 * Navbar.jsx
 * Shared navigation header that appears on both the Product Listing
 * and Shopping Cart pages.
 *
 * Features:
 *  - Logo / brand name linking to home
 *  - Navigation links: Home | Plants | Cart
 *  - Cart icon badge showing total item count (updates dynamically via Redux)
 */
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectCartTotalQuantity } from '../store/CartSlice'
import './Navbar.css'

export default function Navbar() {
  const totalQty = useSelector(selectCartTotalQuantity)
  const { pathname } = useLocation()

  const navLink = (to, label) => (
    <Link
      to={to}
      className={`nav__link${pathname === to ? ' nav__link--active' : ''}`}
    >
      {label}
    </Link>
  )

  return (
    <header className="navbar">
      <div className="navbar__inner">
        {/* Brand */}
        <Link to="/" className="navbar__brand">
          <span className="navbar__leaf" aria-hidden="true">🌿</span>
          <span className="navbar__name">Paradise Nursery</span>
        </Link>

        {/* Navigation */}
        <nav className="navbar__nav" aria-label="Main navigation">
          {navLink('/', 'Home')}
          {navLink('/plants', 'Plants')}

          {/* Cart link with badge */}
          <Link
            to="/cart"
            className={`nav__link nav__link--cart${pathname === '/cart' ? ' nav__link--active' : ''}`}
            aria-label={`Shopping cart, ${totalQty} item${totalQty !== 1 ? 's' : ''}`}
          >
            <span className="cart-icon" aria-hidden="true">🛒</span>
            {totalQty > 0 && (
              <span className="cart-badge" aria-live="polite">{totalQty}</span>
            )}
            <span className="nav__link--cart-label">Cart</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
