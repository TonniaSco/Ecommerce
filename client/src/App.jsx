import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Success from "./pages/Success";
import { Routes, Route } from "react-router-dom";


function App() {
  return (
    <div className="min-h-screen bg-pink-50 font-playfair text-gray-800">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/success" element={<Success />} />
        {/* Add more routes later */}
      </Routes>
    </div>
  );
}

export default App;
