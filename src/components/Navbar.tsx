import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const { cart, removeFromCart } = useCart();
  const { theme, toggleTheme } = useTheme();

  const [showCart, setShowCart] = useState(false);

  return (
    <>
      <nav className="navbar">
        <h2 className="logo">Product Store</h2>

        <div className="nav-right">
          <button
            className="cart-btn"
            onClick={() => setShowCart(true)}
          >
            Cart ({cart.length})
          </button>

          <button
            className="theme-btn"
            onClick={toggleTheme}
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>
      </nav>

      {/* Cart Popup */}

      {showCart && (
        <div className="cart-modal">
          <div className="cart-box">
            <h3>Your Cart</h3>

            {cart.length === 0 && <p>Cart is empty</p>}

            {cart.map((item) => {
              const key = item.cartId ?? item.id;

              return (
                <div key={key} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.title}
                    width="40"
                  />

                  <span>{item.title}</span>

                  <button
                    onClick={() => removeFromCart(key)}
                  >
                    Remove
                  </button>
                </div>
              );
            })}

            <button
              className="close-btn"
              onClick={() => setShowCart(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}