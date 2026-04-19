import React, { useState ,useEffect} from 'react'
import Navbar from './components/Navbar'
import ImageBlock from './components/ImageBlock'
import './App.css'
import Signup from './components/Signup'
import Login from './components/Login'
import{
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from "react-router-dom";
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import Result from './components/Result'

export default function App() {

  const [user,setUser]=useState(null);
  useEffect(()=>{
    const unsubscribe=onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser);
    });
    return ()=> unsubscribe();
  },[]);

  return (
    <div>
      <Router>
        <Navbar/>
        <Routes>
          <Route exact path='/' element={
            user? (
            <div className='main-section'>
              <div className='image-container'>
                <ImageBlock img={"/retinaimg.png"}/>
                <Result className="result-wrapper" result={{
                  hasDR: true,
                  level: "Level 3",
                  confidence: 92.7,
                  date: "09-10-2025"  
                }}/>
              </div>
            </div> 
            ):(
              <Navigate to="/login" replace/>
            )}/>

            
            <Route exact path='/login' element={<Login/>}/>
            <Route exact path='/signup' element={<Signup/>}/>
        </Routes>
      </Router>
    </div>
  )
}
