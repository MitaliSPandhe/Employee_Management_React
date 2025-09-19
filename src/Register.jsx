import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const[register,setRegister] = useState({
    name:"",
    email:"",
    password:"",
    confirm:""
  })

  const inputHandler = (e) => {
    const { name, value } = e.target;
    setRegister({ ...register, [name]: value });
  };


    const registerUser = async(e)=>{
      e.preventDefault();
     await axios.post("http://localhost:8080/register",{
        name:register.name,
        email:register.email,
        password:register.password,
        confirm:register.confirm
      })
      alert("User Registered Successfully..!!!");
      navigate("/login")
    }
 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-blue-50 to-teal-100 px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-extrabold text-teal-600 mb-2 text-center">
          Create account
        </h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Join MyCareerApp — simple, secure, and quick.
        </p>

        <form onSubmit={registerUser} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Full name
            </label>
            <input
              type="text"
              name="name"
              value={register.name}
              onChange={inputHandler}
              placeholder="Your name"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={register.email}
              onChange={inputHandler}
              placeholder="you@example.com"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={register.password}
              onChange={inputHandler}
              placeholder="At least 6 characters"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Confirm password
            </label>
            <input
              type="password"
              name="confirm"
              value={register.confirm}
              onChange={inputHandler}
              placeholder="Repeat password"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 
                         focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 px-4 py-3 rounded-xl bg-gradient-to-r 
                       from-teal-500 to-teal-600 text-white font-semibold 
                       shadow hover:from-teal-600 hover:to-teal-700 transition"
          >
            Register
          </button>
        </form>

        <div className="mt-4 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="/login" className="text-teal-600 font-medium hover:underline">
            Login
          </a>
        </div>
      </div>
    </div>
  );
}

export default Register;
