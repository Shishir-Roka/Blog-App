import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import './App.css'
import authService from './appwrite/auth' 
import { login,logout } from './store/authSlice'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'
import { Outlet } from 'react-router-dom'

function App() {
  const [loading, setLoading] = useState(true)
  const dispatch = useDispatch()

  useEffect(() => {
    authService.getCurrentUser()
      .then((userData) => {
        if (userData) {
          dispatch(login(userData))
        }
        else { dispatch(logout()) }
      })
      .finally(() => setLoading(false))
  }, [])

  return !loading ?
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-20"> 
        <Outlet />
      </main>
      <Footer />
    </div>
    : <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg font-medium text-gray-600">Loading...</div>
      </div>
}

export default App
