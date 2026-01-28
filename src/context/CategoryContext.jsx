import { createContext, useContext, useState } from "react"

const CategoryContext = createContext()

export const useCategory = () => useContext(CategoryContext)

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([
    { id: 1, name: "Noodles" },
    { id: 2, name: "Rice" },
    { id: 3, name: "Instant Food" },
  ])

  const addCategory = (name) => {
    setCategories([...categories, { id: Date.now(), name }])
  }

  const deleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id))
  }

    const updateCategory = (id, newName) => {
    setCategories(
      categories.map((c) =>
        c.id === id ? { ...c, name: newName } : c
      )
    )
  }

  return (
    <CategoryContext.Provider value={{ categories, addCategory, deleteCategory, updateCategory }}>
      {children}
    </CategoryContext.Provider>
  )
}
