import React from 'react'
import '../styles/Navbar.css'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div>
      <nav>
        <div className='navbar'>
            <div className='nav-container'>
                <img src="/logoeye.png" alt="Logo" width="40" height="30" className="d-inline-block align-text-top"/>
                <h1>RetinaAI</h1>
                <Link to="/login" className='login-link'>Login</Link>
            </div>
            <div className='nav-container'>
                <i className="fa-solid fa-user"></i>
            </div>
        </div>
      </nav>
    </div>
  )
}
