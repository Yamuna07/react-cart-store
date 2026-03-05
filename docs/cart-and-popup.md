## Cart and Popup Functionality

**Feature**: Shopping cart with add/remove actions and modal popup.

### Purpose

- Provide a simple cart UX where users can:
  - View products fetched from `https://fakestoreapi.com/products`.
  - Add items to a cart.
  - Open a cart popup from the navbar.
  - Remove items and close the popup.

### Architecture

- **Entry**: `main.tsx` renders `App` inside `ThemeProvider` and `CartProvider`.
- **Cart state**: Managed in `CartContext` using `useLocalStorage` so cart contents persist across reloads.
- **Theme state**: Managed in `ThemeContext`, also via `useLocalStorage`, to remember light/dark mode.
- **Data fetching**: `useFetch` hook uses the `api` axios instance (`baseURL` `https://fakestoreapi.com`) to load products from `/products`.
- **Product list**: `ProductList` uses `useFetch` and renders `ProductCard` components in a grid.
- **Cart UI**:
  - `Navbar` shows the current cart count and a button to open the cart popup.
  - When open, a modal overlay (`cart-modal` / `cart-box`) lists items with image, title, and a remove button.
  - A Close button hides the popup.

### Cart Behavior

- **Add to cart**:
  - `ProductCard` calls `addToCart(product)` from `CartContext`.
  - `CartContext` stores items in `cart` with an additional `cartId` field to uniquely identify each cart entry.
  - `addToCart` uses a functional state update so rapid clicks are handled correctly and always use the latest cart value.
- **Remove from cart**:
  - `Navbar` computes a key for each item as `item.cartId ?? item.id`.
  - The Remove button calls `removeFromCart` with that key.
  - `CartContext` filters the cart using `(item.cartId ?? item.id) !== id` so:
    - Each cart entry is removed individually when `cartId` is present.
    - Existing saved items without a `cartId` still fall back to `id`.

### Popup Behavior

- `Navbar` tracks `showCart` with `useState(false)`.
- Clicking **Cart (N)**:
  - Sets `showCart` to `true`.
  - Renders the modal with the cart content.
- Clicking **Close**:
  - Sets `showCart` back to `false`.
  - Hides the modal.

### Known Console / Rendering Notes

- **Before fix**:
  - Using `item.id` for both the React `key` and removal could cause:
    - React warnings about duplicate child keys when adding the same product multiple times.
    - All copies of a product being removed at once in some scenarios.
- **After fix**:
  - The cart now uses `cartId` when available for both keys and removal, preventing duplicate key warnings and ensuring each cart entry can be removed individually.
  - The `useLocalStorage` hook now guards against missing `window`/`localStorage` and invalid JSON values, preventing blank screens or crashes that could stop the UI from rendering.
  - The theme provider syncs the current theme to the DOM by toggling `body.dark`, which makes the dark mode styles in `index.css` apply correctly.
  - ESLint still reports `react-refresh/only-export-components` on the context files if lint is run, but this does not affect runtime behavior. Those warnings can be resolved later by splitting hooks and providers into separate files if desired.

### Usage Instructions

- **Start the app**:

  ```bash
  npm install
  npm run dev
  ```

- **Typical flow**:
  1. Open the app in the browser on the Vite dev URL.
  2. Wait for products to load from the Fake Store API.
  3. Click **Add To Cart** on any product card.
  4. Click **Cart (N)** in the navbar to open the popup and verify the added items.
  5. Click **Remove** on individual items to confirm they are removed one by one.
  6. Click **Close** to hide the popup.

