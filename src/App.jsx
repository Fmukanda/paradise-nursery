/**
 * App.jsx
 * Root component for Paradise Nursery.
 * Handles client-side routing between:
 *   /             → Landing page (AboutUs + hero)
 *   /plants        → Product listing page
 *   /cart          → Shopping cart page
 */
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import ProductList from './components/ProductList'
import CartItem from './components/CartItem'
import './App.css'

/* ── Landing Page ─────────────────────────────────────────────────────────── */
function LandingPage() {
  const navigate = useNavigate()
  return (
    <div className="landing">
      {/* hero overlay */}
      <div className="landing__overlay" />

      <div className="landing__content">
        {/* leaf decoration */}
        <span className="landing__leaf" aria-hidden="true">🌿</span>

        <h1 className="landing__title">Paradise Nursery</h1>

        <p className="landing__tagline">
          Where every corner blooms into life.
        </p>

        {/* About Us section — graded component */}
        <div className="landing__about">
          <p>
            Welcome to <strong>Paradise Nursery</strong> — your sanctuary for handpicked,
            lovingly grown houseplants. Founded in 2018, we curate collections of air-purifying
            champions, lush tropical beauties, and resilient desert dwellers so that every home,
            studio, or office can breathe a little greener. Each plant leaves our greenhouse only
            when it's ready to thrive in yours.
          </p>
        </div>

        <button
          className="btn btn--hero"
          onClick={() => navigate('/plants')}
        >
          Get Started &nbsp; →
        </button>
      </div>
    </div>
  )
}

/* ── App Shell ────────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <BrowserRouter basename="/paradise-nursery">
      <Routes>
        <Route path="/"       element={<LandingPage />} />
        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart"   element={<CartItem />} />
      </Routes>
    </BrowserRouter>
  )
}
