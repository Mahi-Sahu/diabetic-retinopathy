import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'
import '../styles/SignUp.css'
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const[email,setEmail]= useState("");
    const [password,setPassword]= useState("");
    const [error,setError]= useState("");

    const navigate=useNavigate();

    const handleSignUp= async(e)=>{
        e.preventDefault();
        try{
            await createUserWithEmailAndPassword(auth,email,password);
            navigate("/");
        }catch(err){
            setError(err.message);
        }
    }

  return (
    <div className='signup-container'>
        <div className='auth-container'>
            <h2>Sign Up</h2>
            <form onSubmit={handleSignUp}>
                <label>Email:</label>
                <input id='email-field' type='email' placeholder='Email' value={email} onChange={(e)=> setEmail(e.target.value)}/>
                <label>Password:</label>
                <input id='password-field' type='password' placeholder='Password' value={password} onChange={(e)=> setPassword(e.target.value)}/>
                
                <button type="submit" className='signup-btn'>Sign Up</button>
            </form>
            {error && <p style={{color: "red"}}>{error}</p>}
        </div>
    </div>
  )
}
