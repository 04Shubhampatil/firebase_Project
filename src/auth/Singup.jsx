import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../envaroment/envaroment.js'
import React, { useState } from 'react'

const Singup = () => {
    const [user, setUser] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const submitHandler = async (e) => {
        e.preventDefault()
        if(user.password !== user.confirmPassword) return alert('password not match')
            try {
                const res = await createUserWithEmailAndPassword(auth, user.email, user.password);
                console.log(res)
                alert('user created')
                setUser({name: '', email: '', password: '', confirmPassword: ''})
            } catch (error) {
                console.log(error)
                alert(error.message)
                
            }
    }

  return (
<div className="min-h-screen flex items-center justify-center bg-gray-100">
  <form
    onSubmit={submitHandler}
    className="bg-white p-6 rounded-xl shadow-md w-full max-w-md"
  >
    <h1 className="text-2xl font-semibold mb-4 text-center">Sign Up</h1>

    <input
      type="text"
      placeholder="Name"
      className="w-full mb-3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      value={user.name}
      onChange={(e) => setUser({ ...user, name: e.target.value })}
    />

    <input
      type="email"
      placeholder="Email"
      className="w-full mb-3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      value={user.email}
      onChange={(e) => setUser({ ...user, email: e.target.value })}
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full mb-3 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      value={user.password}
      onChange={(e) => setUser({ ...user, password: e.target.value })}
    />

    <input
      type="password"
      placeholder="Confirm Password"
      className="w-full mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      value={user.confirmPassword}
      onChange={(e) =>
        setUser({ ...user, confirmPassword: e.target.value })
      }
    />

    <button className="w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition">
      Sign Up
    </button>
  </form>
</div>
 )
}

export default Singup