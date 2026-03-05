import type { Product } from "../types/product"
import { useCart } from "../context/CartContext"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {

  const { addToCart } = useCart()

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
        className="product-image"
      />

      <h3 className="product-title">
        {product.title}
      </h3>

      <p className="product-price">
        ${product.price}
      </p>

      <button
        className="add-cart-btn"
        onClick={() => addToCart(product)}
      >
        Add To Cart
      </button>

    </div>
  )
}