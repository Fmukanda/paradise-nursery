/**
 * CartItem.jsx
 * Shopping Cart page for Paradise Nursery.
 *
 * Features:
 *  - Displays total number of plants and total cost prominently
 *  - For each cart item shows: thumbnail, name, unit price, line total
 *  - Increase / Decrease buttons update quantity and all totals
 *  - Delete button removes the item from the cart
 *  - "Continue Shopping" button links back to the product listing page
 *  - "Checkout" button shows a "Coming Soon" alert
 *  - Empty-cart state with a prompt to start shopping
 */
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  selectCartItems,
  selectCartTotalQuantity,
  selectCartTotalCost,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
} from '../store/CartSlice'
import Navbar from './Navbar'
import './CartItem.css'

/* ── Single row in the cart ──────────────────────────────────────────────── */
function CartRow({ item }) {
  const dispatch = useDispatch()
  const lineTotal = (item.price * item.quantity).toFixed(2)

  return (
    <div className="cart-row">
      {/* Thumbnail */}
      <img
        src={item.image}
        alt={item.name}
        className="cart-row__img"
        onError={(e) => {
          e.target.src =
            'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=200&q=80'
        }}
      />

      {/* Info */}
      <div className="cart-row__info">
        <h3 className="cart-row__name">{item.name}</h3>
        <p className="cart-row__unit-price">Unit price: ${item.price.toFixed(2)}</p>
      </div>

      {/* Quantity controls */}
      <div className="cart-row__qty">
        <button
          className="qty-btn"
          onClick={() => dispatch(decreaseQuantity(item.id))}
          aria-label={`Decrease quantity of ${item.name}`}
        >
          −
        </button>
        <span className="qty-value" aria-live="polite">{item.quantity}</span>
        <button
          className="qty-btn"
          onClick={() => dispatch(increaseQuantity(item.id))}
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
      </div>

      {/* Line total */}
      <span className="cart-row__total">${lineTotal}</span>

      {/* Delete */}
      <button
        className="cart-row__delete"
        onClick={() => dispatch(removeItem(item.id))}
        aria-label={`Remove ${item.name} from cart`}
        title="Remove item"
      >
        🗑
      </button>
    </div>
  )
}

/* ── Cart Page ───────────────────────────────────────────────────────────── */
export default function CartItem() {
  const items    = useSelector(selectCartItems)
  const totalQty = useSelector(selectCartTotalQuantity)
  const totalCost= useSelector(selectCartTotalCost)
  const navigate = useNavigate()

  const handleCheckout = () => {
    alert('🌿 Coming Soon! Checkout will be available shortly.')
  }

  return (
    <>
      <Navbar />

      <main className="cart-page">
        <header className="cart-page__header">
          <h2 className="cart-page__title">Shopping Cart</h2>
        </header>

        {items.length === 0 ? (
          /* ── Empty state ───────────────────────────────────────────────── */
          <div className="cart-empty">
            <span className="cart-empty__icon" aria-hidden="true">🛒</span>
            <h3>Your cart is empty</h3>
            <p>Discover our beautiful plant collections and fill it up!</p>
            <button className="btn btn--primary" onClick={() => navigate('/plants')}>
              Browse Plants
            </button>
          </div>
        ) : (
          /* ── Cart content ─────────────────────────────────────────────── */
          <div className="cart-layout">
            {/* Item list */}
            <section className="cart-list" aria-label="Cart items">
              <div className="cart-list__header">
                <span>Plant</span>
                <span className="cart-list__qty-label">Quantity</span>
                <span>Total</span>
                <span></span>
              </div>

              {items.map((item) => (
                <CartRow key={item.id} item={item} />
              ))}
            </section>

            {/* Summary panel */}
            <aside className="cart-summary">
              <h3 className="cart-summary__title">Order Summary</h3>

              <div className="cart-summary__stat">
                <span>Total plants</span>
                <strong aria-live="polite">{totalQty}</strong>
              </div>

              <div className="cart-summary__stat cart-summary__stat--cost">
                <span>Total cost</span>
                <strong aria-live="polite">${totalCost.toFixed(2)}</strong>
              </div>

              <div className="cart-summary__actions">
                <button
                  className="btn btn--primary cart-summary__checkout"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>

                <button
                  className="btn btn--outline"
                  onClick={() => navigate('/plants')}
                >
                  ← Continue Shopping
                </button>
              </div>
            </aside>
          </div>
        )}
      </main>
    </>
  )
}
