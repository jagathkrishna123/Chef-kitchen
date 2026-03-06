// import { Routes, Route, Navigate } from "react-router-dom";
// import AdminLayout from "./Admin/AdminLayout";
// import Categories from "./Admin/Categories";
// import Products from "./Admin/Products";
// import UserProducts from "./User/UserProducts";
// import PosLayout from "./User/PosLayout";
// import Login from "./Admin/Login";

// const App = () => {
//   return (
//     <>
//       <Routes>
//       <Route path="/admin" element={<AdminLayout />}>
//         <Route path="products" element={<Products />} />
//         <Route path="categories" element={<Categories />} />
//       </Route>

//       <Route path="/pos-user" element={<PosLayout />}>
//         <Route index element={<UserProducts />} />
//       </Route>
//     </Routes>
//      <Login/>
//     </>
//   );
// };

// export default App;


import { Routes, Route, Navigate } from "react-router-dom"

import AdminLayout from "./Admin/AdminLayout"
import Products from "./Admin/Products"
import Categories from "./Admin/Categories"

import PosLayout from "./User/PosLayout"
import UserProducts from "./User/UserProducts"
import UserLogin from "./UserLogin"

const App = () => {
  return (
    <Routes>
      {/* Login first */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<UserLogin/>} />

      {/* Admin */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
      </Route>

      {/* POS */}
      <Route path="/pos" element={<PosLayout />}>
        <Route index element={<UserProducts />} />
      </Route>
    </Routes>
  )
}

export default App
