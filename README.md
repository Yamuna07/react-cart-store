# React Cart Store

**React + TypeScript demo app** that fetches products from the Fake Store API and lets users:  

- Add items to a cart  
- View cart in a modal popup  
- Toggle between light and dark themes  

Both **cart and theme** are persisted in `localStorage`.

---

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript  
- **Bundler / Dev server**: Vite  
- **HTTP client**: Axios  
- **State management**: React Context + custom hooks  
- **Styling**: CSS / TailwindCSS (supports light & dark themes)

---

## ✨ Features

### Product Listing
- Fetches products from `https://fakestoreapi.com/products` using a reusable `useFetch` hook.  
- Renders products in a responsive grid with image, title, and price.

### Cart Management
- Global cart state via `CartContext`.  
- Add products to the cart from each product card.  
- Cart is persisted in `localStorage` under the `cart` key.  
- Each cart entry has a unique `cartId` to allow adding the same product multiple times.  
- Modal-style cart popup in the navbar showing image, title, price, and remove button.

### Theme Toggle (Light / Dark)
- Global theme state via `ThemeContext`.  
- Persisted in `localStorage` under the `theme` key.  
- Dark mode implemented with a `body.dark` CSS class applied by the theme provider.  

---

## 📁 Project Structure (Key Files)
src/
├─ main.tsx # App entry; wraps App with ThemeProvider and CartProvider
├─ App.tsx # Layout shell; renders Navbar and ProductList
├─ components/
│ ├─ Navbar.tsx # App header with cart count, popup, and theme toggle
│ ├─ ProductList.tsx # Fetches and renders product grid
│ └─ ProductCard.tsx # Individual product card with "Add To Cart"
├─ context/
│ ├─ CartContext.tsx # Cart context, add/remove handlers, useCart hook
│ └─ ThemeContext.tsx # Theme context, toggle, useTheme hook
├─ hooks/
│ ├─ useFetch.ts # Generic data-fetching hook
│ └─ useLocalStorage.ts # Safe localStorage hook with functional updates
├─ utils/
│ └─ api.ts # Preconfigured Axios instance
├─ types/
│ └─ product.ts # Product type definition
└─ index.css # Global styles including dark mode


---

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
npm run dev
npm run build

How to Use

1.Wait for products to load from the Fake Store API.
2.Click Add To Cart on any product card.
3.Open the cart popup from the navbar to view items.
4.Remove individual items using the Remove button.
5.Toggle Dark / Light Mode in the navbar. Theme persists across reloads.

Error Handling & Stability

useLocalStorage hook falls back to the initial value when:
window/localStorage are unavailable, or
stored data is invalid JSON, or
localStorage operations fail (e.g., quota exceeded).
Prevents crashes and ensures the UI renders reliably.
