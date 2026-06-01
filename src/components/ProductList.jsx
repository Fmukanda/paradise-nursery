/**
 * ProductList.jsx
 * Product listing page for Paradise Nursery.
 *
 * Features:
 *  - Displays all plants grouped by category (Air Purifiers / Tropical Beauties / Desert Dwellers)
 *  - Each plant card shows: thumbnail, name, price, "Add to Cart" button
 *  - "Add to Cart" button is disabled once the plant is already in the cart
 *  - Dispatches addItem action to Redux store on click
 *  - Cart icon badge in Navbar updates dynamically
 *  - Navbar provides navigation to Home and Cart pages
 */
import { useDispatch, useSelector } from 'react-redux'
import { plants, categories } from '../plantsData'
import { addItem, selectIsInCart } from '../store/CartSlice'
import Navbar from './Navbar'
import './ProductList.css'

/* ── Single plant card ──────────────────────────────────────────────────── */
function PlantCard({ plant }) {
  const dispatch = useDispatch()
  const inCart   = useSelector(selectIsInCart(plant.id))

  return (
    <article className="plant-card">
      <div className="plant-card__img-wrap">
        <img
          src={plant.image}
          alt={plant.name}
          className="plant-card__img"
          loading="lazy"
          onError={(e) => {
            e.target.src =
              'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=80'
          }}
        />
        <span className="plant-card__category-tag">{plant.category}</span>
      </div>

      <div className="plant-card__body">
        <h3 className="plant-card__name">{plant.name}</h3>
        <p className="plant-card__desc">{plant.description}</p>

        <div className="plant-card__footer">
          <span className="plant-card__price">${plant.price.toFixed(2)}</span>

          <button
            className={`btn plant-card__btn${inCart ? ' plant-card__btn--added' : ''}`}
            disabled={inCart}
            onClick={() => dispatch(addItem(plant))}
            aria-label={inCart ? `${plant.name} added to cart` : `Add ${plant.name} to cart`}
          >
            {inCart ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </article>
  )
}

/* ── Product Listing Page ───────────────────────────────────────────────── */
export default function ProductList() {
  return (
    <>
      <Navbar />

      <main className="product-page">
        <header className="product-page__header">
          <h2 className="product-page__title">Our Plant Collection</h2>
          <p className="product-page__subtitle">
            Handpicked plants for every style of home and every level of green thumb.
          </p>
        </header>

        {categories.map((category) => (
          <section key={category} className="category-section">
            <h2 className="category-section__title">
              <span className="category-section__icon" aria-hidden="true">
                {category === 'Air Purifiers'     && '🌬️'}
                {category === 'Tropical Beauties' && '🌺'}
                {category === 'Desert Dwellers'   && '🌵'}
              </span>
              {category}
            </h2>

            <div className="plant-grid">
              {plants
                .filter((p) => p.category === category)
                .map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
            </div>
          </section>
        ))}
      </main>
    </>
  )
}
