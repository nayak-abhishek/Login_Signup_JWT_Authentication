import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Home from './pages/Home'
import 'react-toastify/ReactToastify.css';
// import { useState } from 'react'
import RefreshHandler from './RefreshHandler'
import useAuth from './pages/customHook'

interface PrivateRouteProps {
  element: React.ReactElement;
  isAuthenticated: boolean;
}

const PrivateRoute = ({element, isAuthenticated } : PrivateRouteProps)=>{
      
       return isAuthenticated ? element : <Navigate to="/login" />
  }
  
function App() {
  const { isAuthenticated, setIsAuthenticated } = useAuth();
  
  return (
     <div className='App'>
       <RefreshHandler setIsAuthenticated={setIsAuthenticated}/>
       <Routes>
         <Route path='/' element={<Navigate to="/login"/>}/>
         <Route path='/login' element={<Login />}/>
         <Route path='/signup' element={<Signup />}/>
         <Route path='/home' element={<PrivateRoute element={<Home />} isAuthenticated={isAuthenticated} />}/>
       </Routes>
     </div>
  )
}

export default App
