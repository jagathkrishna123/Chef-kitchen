import { createContext, useContext, useState } from "react"

const CategoryContext = createContext()

export const useCategory = () => useContext(CategoryContext)

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([])

//add calegory
  const addCategory = (name) => {
    setCategories([...categories, { id: Date.now(), name }])
  }

// delete category
  const deleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id))
  }
  
// updating the category
  const updateCategory = (id, newName) => {
    setCategories(
      categories.map((c) =>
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
