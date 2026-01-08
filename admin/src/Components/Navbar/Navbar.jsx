import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  const navigate = useNavigate()
  const [openMenu, setOpenMenu] = useState(false)

  const goToDashboard = () => {
    navigate('/dashboard')
  }

  const logout = () => {
   navigate('/login')
  }

  return (
    <div className='navbar'>
      <img className='logo' src="Images/logo-food.png" alt="Logo" />
      <p>Admin panel</p>

      <div className="profile-container">
        <img 
          className='profile'
          src="Images/user.png" 
          alt="User"
          onClick={() => setOpenMenu(!openMenu)}
          style={{ cursor: 'pointer' }}
        />

        {openMenu && (
          <div className="profile-menu">
            <button onClick={goToDashboard}>Dashboard</button>
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar
