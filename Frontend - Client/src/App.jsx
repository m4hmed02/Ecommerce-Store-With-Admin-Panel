import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Contact from "./Pages/Contact"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import ProductDetail from "./Pages/ProductDetail"
import Wishlist from "./Pages/Wishlist"
import Cart from "./Pages/Cart"
import Profile from "./Pages/Profile"
import Checkout from "./Pages/Checkout"
import UserOrders from "./Pages/UserOrders"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/home" element={<Home/>} />
        <Route path="/products/:id" element={<ProductDetail/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/profile" element={<Profile/>} />
        <Route path="/checkout/:id/:qty" element={<Checkout/>} />
        <Route path="/orders" element={<UserOrders/>} />


      </Routes>
    </BrowserRouter>
  )
}

export default App
