import React from "react";

function Welcome() {

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100">
      <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white/70 backdrop-blur-md">
        <div className="text-2xl font-bold text-indigo-600">
          MyCareerApp
        </div>
        <div className="space-x-6">
          <a
            href="/login"
            className="text-indigo-600 hover:text-indigo-800 font-medium transition"
          >
            Login
          </a>
          <a
            href="/register"
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
          >
            Register
          </a>
        </div>
      </nav>

      <main className="flex-grow flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6">
          Welcome to <span className="text-indigo-600">MyCareerApp</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl">
          A one-stop platform to explore internships and jobs, connect with 
          employers, and build your career with ease.  
          Stay ahead with personalized dashboards, real-time applications, 
          and career resources designed for students and professionals.
        </p>
        <div className="mt-8 space-x-4">
          <a
            href="/register"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition"
          >
            Explore Opportunities
          </a>
          <a
            href="/register"
            className="px-6 py-3 bg-white text-indigo-600 border border-indigo-600 rounded-xl shadow hover:bg-indigo-50 transition"
          >
            Learn More
          </a>
        </div>
      </main>

    </div>
  );
}

export default Welcome;
