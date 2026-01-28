import { NavLink } from "react-router-dom"

const Sidebar = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <h1 className="text-xl font-bold mb-6">Digital Menu</h1>

      <nav className="space-y-3">
        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `block p-2 rounded ${isActive ? "bg-gray-300 font-semibold" : ""}`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) =>
            `block p-2 rounded ${isActive ? "bg-gray-300 font-semibold" : ""}`
          }
        >
          Categories
        </NavLink>
      </nav>
    </aside>
  )
}

export default Sidebar
