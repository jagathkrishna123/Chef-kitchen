import { useProduct } from "../context/ProductContext"
import ProductCard from "./ProductCard"

const UserProducts = () => {
  const { products } = useProduct()

  return (
    <div className="grid grid-cols-4 gap-4">
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default UserProducts
