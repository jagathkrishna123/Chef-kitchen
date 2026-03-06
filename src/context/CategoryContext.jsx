import { createContext, useContext, useState, useEffect } from "react"

const CategoryContext = createContext()

export const useCategory = () => useContext(CategoryContext)

export const CategoryProvider = ({ children }) => {

  // ✅ READ from localStorage on first load
  const [categories, setCategories] = useState(() => {
    const stored = localStorage.getItem("categories")
    return stored ? JSON.parse(stored) : []
  })

  // ✅ WRITE to localStorage whenever categories change
  useEffect(() => {
    localStorage.setItem("categories", JSON.stringify(categories))
  }, [categories])

  // add category
  const addCategory = (name) => {
    setCategories((prev) => [
      ...prev,
      { id: Date.now(), name },
    ])
  }

  // delete category
  const deleteCategory = (id) => {
    setCategories((prev) =>
      prev.filter((c) => c.id !== id)
    )
  }

  // update category
  const updateCategory = (id, newName) => {
    setCategories((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, name: newName } : c
      )
    )
  }

  return (
    <CategoryContext.Provider
      value={{ categories, addCategory, deleteCategory, updateCategory }}
    >
      {children}
    </CategoryContext.Provider>
  )
}
