import { useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate()

  const handleLogout = () => {
    navigate("/login")
    console.log("hloooo");
    
  }
  return (
    <header className="h-14 bg-white border-b flex items-center justify-end px-6">
      <div className="text-right flex gap-3">
         <button
          onClick={handleLogout}
          className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
        >
          Logout
        </button>
        <p className="font-semibold">Admin</p>
        <p className="text-sm text-gray-500">admin@gmail.com</p>
      </div>
    </header>
  )
}

export default Navbar
