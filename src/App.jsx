import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./Admin/AdminLayout";
import Categories from "./Admin/Categories";
import Products from "./Admin/Products";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/categories" />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="products" element={<Products />} />
        <Route path="categories" element={<Categories />} />
      </Route>
    </Routes>
  );
};

export default App;
