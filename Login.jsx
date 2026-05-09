import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import '../App.css'
import { FaGithub, FaGoogle, FaApple } from "react-icons/fa"

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="min-h-screen  bg-[#0D1117] w-full text-white">
        <div className="flex flex-col items-center w-full ">
          <FaGithub size={40} className="mt-8"/>
          <p className="text-xl font-semibold text-white mt-4">
            Sign in to Github
          </p>
          <div className=" w-full max-w-sm mt-4">
            <label className="text-sm ">Username or email address</label>
            <input
              type="text"
              className="border border-gray-500 w-full mt-2 rounded-md py-2 px-3"
            ></input>
          </div>

          <div className="w-full max-w-sm mt-4">
            <div className=" flex flex-row justify-between">
              <label className="inline text-sm ">Password</label>
              <a
                href="#"
                className="inline text-sm text-blue-400 hover:underline"
              >
                Forget Password?
              </a>
            </div>
            <input
              type="password"
              className="border border-gray-500 w-full mt-2 rounded-md py-2 px-3"
            ></input>
          </div>
          <button className="w-full max-w-sm bg-green-700 py-2 px-2 rounded-lg mt-4">
            Sign in
          </button>
          <div className="mt-4 max-w-sm w-full  flex flex-row items-center ">
            <div className="grow border-t border-gray-600"></div>
            <p className='mx-1'>or</p>
            <div className="grow border-t border-gray-600"></div>
          </div>
          <button className="w-full max-w-sm bg-[#212830] py-2 px-2 rounded-lg mt-4 flex flex-row items-center justify-center text-sm">
            <FaGoogle className="mr-2" /> Continue with Google
          </button>
          <button className="w-full max-w-sm bg-[#212830] py-2 px-2 rounded-lg mt-4 flex flex-row items-center justify-center">
            <FaApple className="mr-2" /> Continue with Apple
          </button>
          <p className="mt-2 text-sm">
            New to Github?
            <a href="#" className="text-blue-400 ml-1 hover:underline">
              Create an account
            </a>
          </p>
          <p className="mt-2  text-sm text-blue-400 hover:underline">Sign in with passkey</p>
        </div>
      </div>
    </>
  )
}

export default App
