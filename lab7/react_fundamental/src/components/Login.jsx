
import React, { useState } from 'react'

const Login = () => {
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(username, password)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 p-4">

            <div className="w-full max-w-sm bg-gray-800 p-8 rounded-xl shadow-2xl">

                <h1 className="text-3xl font-bold text-white text-center mb-2">
                    Welcome Back
                </h1>

                <p className="text-gray-400 text-center mb-8">
                    Login to your account
                </p>

                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setusername(e.target.value)}
                        required
                        className="w-full p-3 mb-5 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none focus:border-purple-500"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        required
                        className="w-full p-3 mb-6 rounded-lg bg-gray-700 text-white border border-gray-600 outline-none focus:border-purple-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-700 transition duration-300 active:scale-95"
                    >
                        Login
                    </button>

                </form>

                <p className="text-gray-400 text-sm text-center mt-6">
                    Don't have an account?
                    <a href="#" className="text-purple-400 ml-1 hover:underline">
                        Sign Up
                    </a>
                </p>

            </div>
        </div>
    )
}

export default Login
