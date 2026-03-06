

import { useState } from "react"
import { useCategory } from "../context/CategoryContext"
import { useProduct } from "../context/ProductContext"

const Products = () => {
  const { categories } = useCategory()
  const { products, addProduct, deleteProduct, updateProduct } = useProduct()

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    name: "",
    image: "",
    category: "",
    stock: "",
    sizes: { S: "", M: "", L: "" },
    orderTypes: [],
  })

  /* ---------- SIMPLE HANDLERS ---------- */

  // ✅ Handles text, number, select
  const handleInput = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  // ✅ Handles checkbox list
  const toggleOrderType = (type) => {
    setForm(prev => ({
      ...prev,
      orderTypes: prev.orderTypes.includes(type)
        ? prev.orderTypes.filter(t => t !== type)
        : [...prev.orderTypes, type],
    }))
  }

  const resetForm = () => {
    setForm({
      name: "",
      image: "",
      category: "",
      stock: "",
      sizes: { S: "", M: "", L: "" },
      orderTypes: [],
    })
    setEditingId(null)
    setShowForm(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.category) return

    editingId
      ? updateProduct(editingId, form)
      : addProduct(form)

    resetForm()
  }

  const startEdit = (product) => {
    setEditingId(product.id)
    setForm(product)
    setShowForm(true)
  }

  /* ---------- UI ---------- */

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Product
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded shadow w-[420px] mb-6 space-y-3"
        >
          <input
            name="name"
            placeholder="Product Name"
            className="border p-2 w-full"
            value={form.name}
            onChange={handleInput}
          />

          <input
            name="image"
            placeholder="Image URL"
            className="border p-2 w-full"
            value={form.image}
            onChange={handleInput}
          />

          {form.image && (
            <img
              src={form.image}
              alt="preview"
              className="h-20 w-20 rounded object-cover"
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/80")
              }
            />
          )}

          <select
            name="category"
            className="border p-2 w-full"
            value={form.category}
            onChange={handleInput}
          >
            <option value="">Select Category</option>
            {categories.map(c => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            name="stock"
            type="number"
            placeholder="Stock"
            className="border p-2 w-full"
            value={form.stock}
            onChange={handleInput}
          />

          {/* Sizes (inline = very clear) */}
          <div className="flex gap-2">
            {["S", "M", "L"].map(size => (
              <input
                key={size}
                placeholder={`${size} Price`}
                className="border p-2 w-full"
                value={form.sizes[size]}
                onChange={(e) =>
                  setForm(prev => ({
                    ...prev,
                    sizes: { ...prev.sizes, [size]: e.target.value },
                  }))
                }
              />
            ))}
          </div>

          {/* Order Types */}
          <div className="flex gap-4">
            {["DINE_IN", "TAKEAWAY", "DELIVERY"].map(type => (
              <label key={type} className="flex gap-1">
                <input
                  type="checkbox"
                  checked={form.orderTypes.includes(type)}
                  onChange={() => toggleOrderType(type)}
                />
                {type}
              </label>
            ))}
          </div>

          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              {editingId ? "Update" : "Save"}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="text-gray-600"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* TABLE */}
      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-3">Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Sizes</th>
            <th>Order Types</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map(p => (
            <tr key={p.id} className="border-t">
              <td className="p-3">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-10 w-10 rounded object-cover"
                  />
                ) : "-"}
              </td>
              <td>{p.name}</td>
              <td>{p.category}</td>
              <td>{p.stock}</td>
              <td>
                {Object.entries(p.sizes)
                  .filter(([_, v]) => v)
                  .map(([k, v]) => `${k}: ₹${v}`)
                  .join(", ")}
              </td>
              <td>{p.orderTypes.join(", ")}</td>
              <td className="space-x-2">
                <button
                  onClick={() => startEdit(p)}
                  className="text-blue-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Products
