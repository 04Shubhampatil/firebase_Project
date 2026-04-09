import React from 'react'
import Singup from './auth/Singup'
import Login from './auth/Login'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'


const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      
   <BrowserRouter>
   <nav className="bg-white shadow-md">
        <ul className="flex justify-end gap-6 px-8 py-4 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-blue-600 transition">
              Sign Up
            </Link>
          </li>
          <li>
            <Link to="/login" className="hover:text-blue-600 transition">
              Log In
            </Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<Singup />} />
        <Route path="/login" element={<Login />} />
      </Routes>

   </BrowserRouter>
      

    </div>
  )
}

export default App





      {/* Main Content */}
      
      <div>
         <Singup />
          <Login/>
      </div>