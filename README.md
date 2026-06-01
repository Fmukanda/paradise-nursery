# 🌿 Paradise Nursery

A React + Redux shopping application where users can browse and purchase beautiful houseplants.

**Live Demo:** [View the application](https://fmukanda.github.io/paradise-nursery/)

---

## Project Overview

Paradise Nursery is a front-end shopping application built with **React**, **Redux Toolkit**, and **React Router**. Users can browse plants organized in categories, add them to a shopping cart, adjust quantities, and proceed to checkout.

---

## Features

| Page | Features |
|------|----------|
| **Landing Page** | Background image, company description, company name, "Get Started" button |
| **Product Listing** | 18 plants across 3 categories, thumbnail + name + price + Add to Cart, button disables after add |
| **Shopping Cart** | Per-item controls (increase / decrease / delete), order summary, total quantity & cost |
| **Navbar** | Sticky header on Product & Cart pages, dynamic cart badge, links to all 3 pages |

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev) | UI library |
| [Redux Toolkit](https://redux-toolkit.js.org) | Global state (cart) |
| [React Redux](https://react-redux.js.org) | React ↔ Redux bindings |
| [React Router v6](https://reactrouter.com) | Client-side routing |
| [Vite](https://vitejs.dev) | Build tool & dev server |

---

## File Structure

```
paradise-nursery/
├── index.html                      # HTML entry point
├── vite.config.js                  # Vite configuration (base path for GitHub Pages)
├── package.json
├── README.md
└── src/
    ├── main.jsx                    # React root – mounts Provider + App
    ├── App.jsx                     # Routes + Landing page component
    ├── App.css                     # Landing page & shared button styles (background image here)
    ├── index.css                   # Global reset + CSS variables
    ├── plantsData.js               # Static catalogue: 18 plants, 3 categories
    ├── store/
    │   ├── store.js                # Redux store configuration
    │   └── CartSlice.jsx           # Cart slice: actions + selectors
    └── components/
        ├── Navbar.jsx              # Shared sticky navigation header
        ├── Navbar.css
        ├── ProductList.jsx         # Product listing page
        ├── ProductList.css
        ├── CartItem.jsx            # Shopping cart page
        ├── CartItem.css
        ├── AboutUs.jsx             # Company description component
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/paradise-nursery.git
cd paradise-nursery

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173/paradise-nursery/](http://localhost:5173/paradise-nursery/) in your browser.

---

## Building for Production

```bash
npm run build
```

Output is placed in the `dist/` folder.

---

## Deploying to GitHub Pages

1. Push your code to a **public** GitHub repository named `paradise-nursery`.
2. Install the deployment helper:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```
4. Deploy:
   ```bash
   npm run deploy
   ```
5. In your repository → **Settings → Pages**, set the source branch to `gh-pages`.

Your app will be live at `https://<your-username>.github.io/paradise-nursery/`.

---

## Redux Architecture

The cart state is managed by a single Redux slice (`CartSlice.jsx`):

```
state.cart.items  →  Array<{ id, name, image, price, quantity, category }>
```

### Actions

| Action | Payload | Effect |
|--------|---------|--------|
| `addItem` | plant object | Adds plant with `quantity: 1` (no duplicates) |
| `removeItem` | plant `id` | Removes item entirely |
| `increaseQuantity` | plant `id` | `quantity += 1` |
| `decreaseQuantity` | plant `id` | `quantity -= 1`, removes if reaches 0 |
| `clearCart` | — | Empties the cart |

### Selectors

| Selector | Returns |
|----------|---------|
| `selectCartItems` | All cart items |
| `selectCartTotalQuantity` | Sum of all quantities |
| `selectCartTotalCost` | Sum of `price × quantity` for all items |
| `selectIsInCart(id)` | Boolean — is that plant already in cart? |

---

## Plant Categories

| Category | Count | Description |
|----------|-------|-------------|
| 🌬️ Air Purifiers | 6 | Clean the air, thrive in low light |
| 🌺 Tropical Beauties | 6 | Bold, dramatic statement plants |
| 🌵 Desert Dwellers | 6 | Low-maintenance succulents & cacti |

---

## License

This project was created as a course assignment. Plant images are sourced from [Unsplash](https://unsplash.com) under the Unsplash License.
