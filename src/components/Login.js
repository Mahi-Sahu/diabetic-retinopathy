import React, { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase';
import '../styles//Login.css'
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState("");

    const navigate=useNavigate();

    const handleLogin=async(e)=>{
        e.preventDefault();
        try{
            await signInWithEmailAndPassword(auth,email,password);
            navigate("/");
        }catch(err){
            setError(err.message);
        }
    }

  return (
    <div className='login-container'>
        <div className='auth-container'>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <label>Email:</label>
                <input id='email-field' type='email' placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
                <label>Password:</label>
                <input id='password-field' type='password' placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
                <div className='login-footer'>
                    <button type="submit" className='login-btn'>Login</button>
                    <p>Don't have an account? <Link to="/signup" className="signup-link">Sign Up</Link></p>
                </div>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
        </div>
      
    </div>
  )
}
