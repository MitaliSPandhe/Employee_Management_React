import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const [credential,setCredential] = useState({
    email:"",
    password:""
  })
  
  const inputHandler = (e)=>{
   const{name,value} = e.target;
   setCredential((old)=>({...old,[name]:value}))
  }
  
  const navigate = useNavigate();

const login = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post("http://localhost:8080/login", {
      email: credential.email,
      password: credential.password,
    });

    if (response.status === 200 && response.data) {
      navigate("/dashboard")
    } else {
      alert("Invalid Credentials");
      navigate("/login")
    }
  } catch (error) {
    console.error("Login error:", error);
    alert("Invalid Credentials");
    navigate("/login")
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
       
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Login
        </h2>

        <form onSubmit={login} className="space-y-5">
    
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              name="email"
              value={credential.email}
              onChange={inputHandler}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              name="password"
              value={credential.password}
              onChange={inputHandler}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

  
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-sm text-center text-gray-600">
          Don’t have an account?{" "}
          <a href="/register" className="text-indigo-600 hover:underline">
            Register
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;

