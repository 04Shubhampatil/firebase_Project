import React from "react";
import Signup from "./auth/Singup";
import Login from "./auth/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import Home from "./pages/Home";
import Navbar from "./auth/share/Navbar";
import ProductDashboard from "./pages/ProductDashboard.jsx";
import AddProduct from "./pages/AddProduct.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/dashboard" element={<ProductDashboard />} />  
          

        
        

          
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
};

export default App;
