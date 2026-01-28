// import { useState } from "react"
// import { useCategory } from "../context/CategoryContext"

// const Categories = () => {
//   const { categories, addCategory, deleteCategory } = useCategory()
//   const [showForm, setShowForm] = useState(false)
//   const [name, setName] = useState("")

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!name.trim()) return
//     addCategory(name)
//     setName("")
//     setShowForm(false)
//   }

//   return (
//     <div>
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-xl font-semibold">Category</h2>
//         <button
//           onClick={() => setShowForm(!showForm)}
//           className="bg-black text-white px-4 py-2 rounded"
//         >
//           Add Category
//         </button>
//       </div>

//       {showForm && (
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white p-4 mb-6 rounded shadow w-80"
//         >
//           <input
//             type="text"
//             placeholder="Category Name"
//             className="border p-2 w-full mb-3"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//           <button className="bg-blue-600 text-white px-4 py-2 rounded">
//             Save
//           </button>
//         </form>
//       )}

//       <div className="bg-white rounded shadow">
//         <table className="w-full">
//           <thead className="bg-gray-300 text-left">
//             <tr>
//               <th className="p-3">Name</th>
//               <th className="p-3">Products</th>
//               <th className="p-3">Stock</th>
//               <th className="p-3">Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {categories.map((cat) => (
//               <tr key={cat.id} className="border-t">
//                 <td className="p-3">{cat.name}</td>
//                 <td className="p-3">0</td>
//                 <td className="p-3">0</td>
//                 <td className="p-3 space-x-2">
//                   <button className="text-blue-600">Edit</button>
//                   <button
//                     onClick={() => deleteCategory(cat.id)}
//                     className="text-red-600"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default Categories



import { useState } from "react"
import { useCategory } from "../context/CategoryContext"

const Categories = () => {
  const { categories, addCategory, deleteCategory, updateCategory } =
    useCategory()

  const [showForm, setShowForm] = useState(false)
  const [name, setName] = useState("")

  const [editId, setEditId] = useState(null)
  const [editName, setEditName] = useState("")

  const handleAdd = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    addCategory(name)
    setName("")
    setShowForm(false)
  }

  const startEdit = (cat) => {
    setEditId(cat.id)
    setEditName(cat.name)
  }

  const saveEdit = () => {
    if (!editName.trim()) return
    updateCategory(editId, editName)
    setEditId(null)
    setEditName("")
  }

  const cancelEdit = () => {
    setEditId(null)
    setEditName("")
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Category</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Add Category
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-white p-4 mb-6 rounded shadow w-80"
        >
          <input
            type="text"
            placeholder="Category Name"
            className="border p-2 w-full mb-3"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
        </form>
      )}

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
            {categories.map((cat) => (
              <tr key={cat.id} className="border-t">
                <td className="p-3">
                  {editId === cat.id ? (
                    <input
                      className="border p-1 w-full"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    cat.name
                  )}
                </td>

                <td className="p-3">0</td>
                <td className="p-3">0</td>

                <td className="p-3 space-x-2">
                  {editId === cat.id ? (
                    <>
                      <button
                        onClick={saveEdit}
                        className="text-green-600"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-gray-600"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => startEdit(cat)}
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
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Categories

