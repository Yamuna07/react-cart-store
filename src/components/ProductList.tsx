import { useFetch } from "../hooks/useFetch"
import type { Product } from "../types/product"
import ProductCard from "./ProductCard"

export default function ProductList() {

  const { data, loading, error } = useFetch<Product[]>("/products")

  if (loading) return <p>Loading...</p>

  if (error) return <p>{error}</p>

  return (
    <div className="grid">

      {data?.map(product => (
        <ProductCard key={product.id} product={product}/>
      ))}

    </div>
  )
}