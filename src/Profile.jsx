import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

function Profile() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState({
    id: 0,
    name: "",
    email: "",
    password: ""
  });

   const inputHandler = (e)=>{
    const{name,value} = e.target;
    setUser((old) =>({...old,[name]:value}))
  }

  useEffect(() => {
      const getUserByID = async () => {
      const response = await axios.get(`http://localhost:8080/getById?id=${id}`);
      setUser(response.data)
    };
    getUserByID();
  },[id])

  const updateUser =async(e)=>{
    e.preventDefault();
    await axios.put('http://localhost:8080/update',{id:user.id,name:user.name,email:user.email,password:user.password})
    alert("User Profile Updated...!!!");
    navigate("/users")
  }

 
  return (
    <>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-100 via-blue-50 to-teal-100">
        <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white/80 backdrop-blur-md border-b border-gray-200">
          <div className="text-2xl font-bold text-teal-600">MyCareerApp</div>
          <div className="space-x-6">
            <button onClick={() => { navigate("/") }} className="px-4 py-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition shadow">
              Logout
            </button>
          </div>
        </nav>
        <div className="max-w-md mx-auto mt-12 bg-white/90 backdrop-blur-md shadow-lg rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-teal-600 mb-6 text-center">
            Update User
          </h2>
          <form onSubmit={updateUser} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                ID
              </label>
              <input
                type="text"
                name='id'
                value={user.id}
                readOnly
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-700 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
               value={user.name}
               onChange={inputHandler}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={user.email}
                onChange={inputHandler}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={user.password}
                onChange={inputHandler}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="w-full px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 text-white font-semibold shadow-md hover:from-teal-600 hover:to-teal-700 transition-all"
              >
                Update
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Profile
