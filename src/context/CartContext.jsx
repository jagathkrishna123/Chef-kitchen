import { createContext, useContext, useState } from "react"

const CartContext = createContext()
export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])
  const [isOpen, setIsOpen] = useState(false)

  const addToCart = (product, size) => {
    const price = Number(product.sizes[size])

    setCart(prev => {
      const existing = prev.find(
        i => i.id === product.id && i.size === size
      )

      if (existing) {
        return prev.map(i =>
          i === existing ? { ...i, qty: i.qty + 1 } : i
        )
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          size,
          price,
          qty: 1,
        },
      ]
    })

    setIsOpen(true)
  }

  const updateQty = (index, qty) => {
    if (qty < 1) return
    setCart(prev =>
      prev.map((i, idx) =>
        idx === index ? { ...i, qty } : i
      )
    )
  }

  const removeItem = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        addToCart,
        updateQty,
        removeItem,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
