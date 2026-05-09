import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { FaGithub, FaGoogle, FaApple } from "react-icons/fa"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
function App() {
  const [count, setCount] = useState(0)

  return (
    <Routes>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/SignUp' element={<SignUp/>}></Route>
    </Routes>
  )
}

export default App
