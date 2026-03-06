import { useState } from "react"
import { useCart } from "../context/CartContext"

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  const sizes = Object.entries(product.sizes).filter(
    ([_, v]) => v
  )

  const [selectedSize, setSelectedSize] = useState(
    sizes[0]?.[0]
  )

  return (
    <div className="bg-orange-600 rounded-xl shadow-xl hover:shadow-lg transition overflow-hidden">
      
      {/* Image */}
      {product.image && (
        <div className="relative bg-gray-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-40 w-full object-cover"
          />
          <span className="absolute top-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
            Bestseller
          </span>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>

        {/* Sizes */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {sizes.map(([size, price]) => (
            <button
              key={size}
              onClick={() => setSelectedSize(size)}
              className={`border px-3 py-1 rounded text-sm transition
                ${
                  selectedSize === size
                    ? "bg-black text-white border-black"
                    : "bg-white hover:bg-gray-100"
                }`}
            >
              {size}
            </button>
          ))}
        </div>

        {/* Price */}
        {selectedSize && (
          <p className="mt-3 text-lg font-bold">
            ₹{product.sizes[selectedSize]}
          </p>
        )}

        {/* Add Button */}
        <button
          onClick={() => addToCart(product, selectedSize)}
          className="mt-4 w-full bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard
