import { createContext, useContext, useState, useEffect } from "react"

const ProductContext = createContext()

export const useProduct = () => useContext(ProductContext)

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem("products")
    return stored ? JSON.parse(stored) : []
  })

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products))
  }, [products])

  const addProduct = (product) => {
    setProducts((prev) => [
      ...prev,
      { ...product, id: Date.now() },
    ])
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter(p => p.id !== id))
  }

  const updateProduct = (id, updatedProduct) => {
    setProducts((prev) =>
      prev.map(p =>
        p.id === id ? { ...p, ...updatedProduct } : p
      )
    )
  }

  return (
    <ProductContext.Provider
      value={{ products, addProduct, deleteProduct, updateProduct }}
    >
      {children}
    </ProductContext.Provider>
  )
}
