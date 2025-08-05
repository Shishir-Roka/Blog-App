import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import './App.css'
import authService from './appwrite/auth' 
import { login,logout } from './store/authSlice'
import Footer from './components/Footer/Footer'
import Header from './components/Header/Header'

function App() {
  // Important when the data fetch takes time 
  
    const [loading,setLoading] = useState(true)
    const dispatch = useDispatch()

    useEffect(()=>{
      authService.getCurrentUser()
      .then((userData)=>{
          if(userData){
            dispatch(login(userData))
          }
          else{dispatch(logout()) }
      })
      .finally(()=>setLoading(false))
   
    },[])


    return !loading ? 
    <div>
     <Header/>
      <main>
        {/* <OutLet/> */}
      </main>
      <Footer/>
    </div>
    :  <> <div>Loading</div></>
}

export default App
