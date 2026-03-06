import { useState } from "react"
import { useCategory } from "../context/CategoryContext"
import { useProduct } from "../context/ProductContext"

const Categories = () => {
  const { categories, addCategory, deleteCategory, updateCategory } = useCategory()
  const { products } = useProduct()

  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState("add") // add | edit
  const [name, setName] = useState("")
  const [editId, setEditId] = useState(null)

  const openAdd = () => {
    setMode("add")
    setName("")
    setEditId(null)
    setIsOpen(true)
  }

  const openEdit = (cat) => {
    setMode("edit")
    setName(cat.name)
    setEditId(cat.id)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setName("")
    setEditId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return

    if (mode === "add") {
      addCategory(name)
    } else {
      updateCategory(editId, name)
    }

    closeModal()
  }

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Category</h2>
        <button
          onClick={openAdd}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Category
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow">
        <table className="w-full">
          <thead className="bg-gray-300 text-left">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Products</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
         <tbody>
  {categories.map((cat) => {
    const productCount = products.filter(
      (p) => p.category === cat.name
    ).length

    return (
      <tr key={cat.id} className="border-t">
        <td className="p-3">{cat.name}</td>
        <td className="p-3">{productCount}</td>
        <td className="p-3">0</td>
        <td className="p-3 space-x-3">
          <button
            onClick={() => openEdit(cat)}
            className="text-blue-600"
          >
            Edit
          </button>
          <button
            onClick={() => deleteCategory(cat.id)}
            className="text-red-600"
          >
            Delete
          </button>
        </td>
      </tr>
    )
  })}
</tbody>

        </table>
      </div>

      {/* Modal  form -----------------------*/}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white w-96 p-6 rounded shadow-lg"
          >
            <h3 className="text-lg font-semibold mb-4">
              {mode === "add" ? "Add Category" : "Edit Category"}
            </h3>

            <input
              type="text"
              placeholder="Category name"
              className="border p-2 w-full mb-4"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />

            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeModal}
                className="px-4 py-2 border rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default Categories
