import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Welcome from './Welcome'
import Login from './Login'
import Register from './Register'
import Dashboard from './Dashboard'
import Users from './Users'
import Profile from './Profile'
import Footer from './Footer'

function App() {

  return (
    <>
     <Routes>
      <Route path='/' element={<Welcome/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/register' element={<Register/>}></Route>
      <Route path='/dashboard' element={<Dashboard/>}></Route>
      <Route path='/users' element={<Users/>}></Route>
      <Route path='/profile/:id' element={<Profile/>}></Route>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
