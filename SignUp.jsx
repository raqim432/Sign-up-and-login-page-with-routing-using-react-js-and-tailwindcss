import { useState } from 'react'
import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import '../App.css'
import { FaGithub, FaGoogle, FaApple } from "react-icons/fa"

function App() {
  const [count, setCount] = useState(0)
  return (
    <>
      <div className="min-h-screen grid lg:grid-cols-2 grid-cols-1">
        {/* Left part*/}
        <div className="bg-[url('/bg-image.webp')] bg-cover  min-h-screen">
          <div className="mt-20 text-white flex flex-col items-center">
            <div>
              <p className="text-3xl font-semibold mb-3">
                Create your free account
              </p>
              <p className="text-sm mb-3">
                Explore GitHub's core features for individuals and
                organizations.
              </p>
              <p className="text-sm">See Whats included</p>
            </div>
            <img src="dos-amigos@2x.webp" className="max-h-96 mt-20"></img>
          </div>
        </div>
        {/* Right part*/}
        <div className="flex flex-col items-center px-6">
          <div className="text-sm w-full flex flex-row justify-end ">
            Already have an account?{" "}
            <a href="/login" className="underline ml-4">
              Sign in →
            </a>
          </div>
          <div className="w-full max-w-sm">
            <h2 className="font-semibold mt-20">Signup for Github</h2>
            <button className="w-full bg-[#f6f8fa] py-1 rounded-lg text-sm font-medium flex flex-row items-center justify-center mt-6">
              <FaGoogle className="mr-3" /> Continue with Google
            </button>
            <button className="w-full bg-[#f6f8fa] py-1 rounded-lg text-sm font-medium flex flex-row items-center justify-center mt-2">
              <FaApple className="mr-3" /> Continue with Apple
            </button>
            <div className="mt-4 max-w-sm w-full  flex flex-row items-center ">
              <div className="grow border-t border-gray-300"></div>
              <p>or</p>
              <div className="grow border-t border-gray-300"></div>
            </div>
            <div className="mt-4">
              <label className="text-sm font-semibold mt-3">Email</label>
              <input
                type="email"
                className="border border-gray-500 w-full mt-2 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Email"
              ></input>
            </div>
            <div className="mt-6">
              <label className="text-sm font-semibold ">Password</label>
              <input
                type="password"
                className="border border-gray-500 w-full mt-2 rounded-md py-2 px-3"
                placeholder="Password"
              ></input>
            </div>
            <p className="text-sm text-[#58635b]">
              Password should be at least 15 characters OR at least 8 characters
              including a number and a lowercase letter.
            </p>
            <div className="mt-4">
              <label className="text-sm font-semibold mt-3">Username</label>
              <input
                type="text"
                className="border border-gray-500 w-full mt-2 rounded-md py-2 px-3"
                placeholder="Username"
              ></input>
              <p className="text-sm text-[#58635b]">
                Password should be at least 15 characters OR at least 8
                characters including a number and a lowercase letter.
              </p>
            </div>

            <label className="text-sm font-semibold mt-3">
              Your Country/ Region
              <select className="w-full border p-2 rounded-lg font-normal text-[#58635b]">
                <option>Bangladesh</option>
                <option>India</option>
                <option>China</option>
              </select>
            </label>

            <div>
              <p className="mt-5 text-sm font-semibold">Email Preferences</p>
              <input type="checkbox" className="mr-2"></input>
              <span className="text-sm text-gray-500">
                Receive occasional product update and announcement
              </span>
            </div>
            <button className="font-semibold text-white py-2 px-2 w-full bg-black rounded-lg mt-4">
              Create Account
            </button>
            <p className="text-sm text-[#58635b]">
              Password should be at least 15 characters OR at least 8 characters
              including a number and a lowercase letter.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
