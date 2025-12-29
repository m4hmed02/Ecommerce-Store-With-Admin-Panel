import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import AddProducts from "./Pages/AddProducts"
import Messages from './Pages/Messages'
import Orders from "./Pages/Orders"

function App() {

  return (
    <BrowserRouter>
      
      <Routes>
        
        <Route path="/" element={<Home/>} />
        <Route path="addProduct" element={<AddProducts/>} />
        <Route path="/orders" element={<Orders/>} />
        <Route path="/messages" element={<Messages/>} />
        
      </Routes>

    </BrowserRouter>
  )
}

export default App
