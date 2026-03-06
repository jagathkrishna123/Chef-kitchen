import { Outlet, useNavigate } from "react-router-dom"
import CartSidebar from "./CartSidebar"
import CartButton from "./CartButton"


const PosLayout = () => {
    const navigate = useNavigate()

  const handleLogout = () => {
    navigate("/login")
    console.log("hloooo");
    
  }
  return (
    <div className="h-screen flex flex-col bg-gray-100">

      {/* HEADER */}
      <header className="h-14 bg-white shadow flex items-center justify-between px-4">
        <h1 className="text-lg font-semibold">POS</h1>
        <div className="flex ">
          <CartButton />
           <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <main className="flex-1 p-4 overflow-y-auto">
        <Outlet />
      </main>

      {/* CART */}
      <CartSidebar />
    </div>
  )
}

export default PosLayout
