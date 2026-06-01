import { createSlice } from '@reduxjs/toolkit'

/**
 * CartSlice.jsx
 * Redux Toolkit slice managing all shopping cart state for Paradise Nursery.
 *
 * State shape:
 *   items: Array of { id, name, image, price, quantity, category }
 *
 * Actions:
 *   addItem(plant)       – adds a new plant to the cart (quantity 1)
 *   removeItem(id)       – removes a plant entirely from the cart
 *   increaseQuantity(id) – increments a plant's quantity by 1
 *   decreaseQuantity(id) – decrements a plant's quantity by 1 (removes if reaches 0)
 *   clearCart()          – empties the entire cart
 */
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const plant = action.payload
      const existing = state.items.find((item) => item.id === plant.id)
      if (!existing) {
        state.items.push({ ...plant, quantity: 1 })
      }
    },

    removeItem: (state, action) => {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
    },

    increaseQuantity: (state, action) => {
      const id = action.payload
      const item = state.items.find((item) => item.id === id)
      if (item) item.quantity += 1
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload
      const item = state.items.find((item) => item.id === id)
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1
        } else {
          state.items = state.items.filter((i) => i.id !== id)
        }
      }
    },

    clearCart: (state) => {
      state.items = []
    },
  },
})

export const { addItem, removeItem, increaseQuantity, decreaseQuantity, clearCart } =
  cartSlice.actions

// Selectors
export const selectCartItems = (state) => state.cart.items
export const selectCartTotalQuantity = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartTotalCost = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectIsInCart = (id) => (state) =>
  state.cart.items.some((item) => item.id === id)

export default cartSlice.reducer
