import React, { useState } from 'react'
import { data, Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../store/authSlice'
import { useDispatch } from 'react-redux'
import Button from './Button'
import authService from '../appwrite/auth'
import Logo from './Logo'
import { set, useForm } from 'react-hook-form'
import { Input } from './Input'



function Signup() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [error, setError ]= useState("")
    const [register, handelSumbit] = useForm()

     const create = async()=>{
      setError("")
      try {
       const userData= await authService.createAccount(data)
       if(userData){
         const user = await authService.getCurrentUser()
         if(user){
            dispatch(authLogin(user))
            navigate("/")
         }

       }


      } catch (error) {
        setError(error
        )
      }

    }

return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <form onSubmit={handelSumbit(create)}>
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
        </div>
        <div className="mt-8 space-y-6">
          <div className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              {...register,("name",{ require:true})}

            />
            <Input
              label="Email address"
              type="email"
              placeholder="Enter your email address"
              value={email}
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
              placeholder="Create a password"
              value={password}
              {...register("password",{ 
                  required :true
              })}
              autoComplete="new-password"
              
            />
          </div>

          <div>
            <button
             type='submit'
              className="group relative w-full flex justify-center py-2.5 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-200"
            >
              Sign up
            </button>
          </div>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to={"/login"}
                className="font-medium text-blue-600 hover:text-blue-500 transition duration-200"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
        </form>
      </div>
    </div>
  );
}

export default Signup
