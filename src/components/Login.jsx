import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import { useDispatch } from 'react-redux'
import Button from './Button'
import authService from '../appwrite/auth'
import Logo from './Logo'
import { set, useForm } from 'react-hook-form'
import { Input } from './Input'

function Login() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [register, handelSumbit] = useForm()
  const [error, setError] = useState(null)

  const login = async () => {
    setError("")
    try {
      const session = await authService.login(data)
      if (session) {
        const userData = await authService.getCurrentUser();
        if (userData) {
          dispatch(authLogin(userData))
          navigate('/')
        }
      } else {
        setError("No session created, please try again")
      }

    } catch (error) {
      setError(error)
    }


  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <form onSubmit={handelSumbit(login)} >
          <div className="mt-8 space-y-6">
            <div className="space-y-4">
              <Input
                label="Email address"
                type="email"
                placeholder="Email address"
                value={email}
                autoComplete="email"
                
                {...register('email', {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid email address"
                  }
                })}

              />
              <Input
                label="Password"
                type="password"
                placeholder="Password"
                value={password}
                {...register('password', {
                  required: "Password is required"
                })}
                
              />
            </div>

            <div>
              <button
                type='submit'
                className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
              >
                Sign in
              </button>
            </div>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  to="/signup"
                  className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
                >
                  Sign up
                </Link>
              </p>
              {error && (
                <p className="text-red-500 text-sm mt-2">
                  {error}
                </p>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  );

}

export default Login
