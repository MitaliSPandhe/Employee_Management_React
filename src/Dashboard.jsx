import React from 'react'
import { useNavigate } from 'react-router-dom';

function Dashboard() {

  const navigate = useNavigate();



  return (
    <>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-100 via-blue-50 to-teal-100">
        <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="text-2xl font-bold text-teal-600">MyCareerApp</div>
          <div className="space-x-6">
            <button
              onClick={()=>{navigate("/users")}}
              className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition shadow"
            >
              All Users
            </button>
            <button onClick={()=>{navigate("/")}}  className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition shadow">
              Logout
            </button>
          </div>
        </nav>

        <main className="flex-grow flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6">
            Welcome to{" "}
            <span className="text-teal-600">Employee Dashboard</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
            Manage employees, track leaves, and monitor team activities
            in a clean and modern interface.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
            <div className="bg-gradient-to-br from-teal-500 to-teal-400 text-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <h2 className="font-medium text-lg">Total Employees</h2>
              <p className="text-3xl font-bold mt-2">120</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-400 text-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <h2 className="font-medium text-lg">Active</h2>
              <p className="text-3xl font-bold mt-2">98</p>
            </div>
            <div className="bg-gradient-to-br from-amber-500 to-yellow-400 text-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <h2 className="font-medium text-lg">On Leave</h2>
              <p className="text-3xl font-bold mt-2">22</p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default Dashboard
