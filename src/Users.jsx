import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Users() {

  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  const user = async () => {
    const response = await axios.get("http://localhost:8080/getAll")
    setUsers(response.data)
  }
  useEffect(() => {
    user();
  }, [])

  const deleteUser = async (id) => {
    const api_url = `http://localhost:8080/delete?id=${id}`
    await axios.delete(api_url)

    const updatedList = users.filter((user) => user.id !== id);
    setUsers(updatedList);
  }

  const updateUser = (id) => {
    navigate(`/profile/${id}`)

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

        <div className="max-w-6xl mx-auto mt-10 px-4 w-full">
          <div className="overflow-x-auto rounded-xl shadow-lg">
            <table className="min-w-full border-collapse bg-white/90 backdrop-blur-md text-sm text-left text-gray-700">
              <thead>
                <tr className="bg-gradient-to-r from-teal-500 to-teal-600 text-white uppercase tracking-wider text-sm">
                  <th className="px-6 py-3">ID</th>
                  <th className="px-6 py-3">Name</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Password</th>
                  <th className="px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, i) => (
                  <tr
                    key={i}
                    className="odd:bg-gray-50 even:bg-white hover:bg-teal-50 transition-colors duration-200">
                    <td className="px-6 py-4 font-medium">{user.id}</td>
                    <td className="px-6 py-4">{user.name}</td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">{user.password}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-3">
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 focus:ring-2 focus:ring-red-400 transition"

                        >
                          Delete
                        </button>
                        <button
                          onClick={() => updateUser(user.id)}
                          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 focus:ring-2 focus:ring-blue-300 transition"
                        >
                          Show
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {users.length === 0 && (
                  <tr>
                    <td
                      colSpan="4"
                      className="px-6 py-6 text-center text-gray-500">
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>




      </div>
    </>
  )
}

export default Users
