import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../envaroment/envaroment.js";

const Login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await signInWithEmailAndPassword(
        auth,
        user.email,
        user.password,
      );
      console.log(res);
      alert("user logged in");
      setUser({ name: "", email: "", password: "", confirmPassword: "" });
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };
  return (
   <div className="min-h-screen flex items-center justify-center bg-gray-100">
  <form
    onSubmit={submitHandler}
    className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm"
  >
    <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>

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
      className="w-full mb-4 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      value={user.password}
      onChange={(e) => setUser({ ...user, password: e.target.value })}
    />

    <button className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
      Login
    </button>
  </form>
</div>
  );
};

export default Login;
