

// import React from "react"
// import ReactDOM from "react-dom/client"
// import { BrowserRouter } from "react-router-dom"
// import App from "./App"
// import "./index.css"
// import { CategoryProvider } from "./context/CategoryContext"
// import { ProductProvider } from "./context/ProductContext"

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <CategoryProvider>
//         <ProductProvider>
//         <App />
//         </ProductProvider>
//       </CategoryProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// )


import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import "./index.css"
import { CategoryProvider } from "./context/CategoryContext"
import { ProductProvider } from "./context/ProductContext"
import { CartProvider } from "./context/CartContext"



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <CategoryProvider>
        <ProductProvider>
          <CartProvider>
            <App />
          </CartProvider>
        </ProductProvider>
      </CategoryProvider>
    </BrowserRouter>
  </React.StrictMode>
)
