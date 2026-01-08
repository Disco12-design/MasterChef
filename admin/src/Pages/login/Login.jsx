import React, { useContext, useState } from 'react'
import { useNavigate } from "react-router-dom";
import './Login.css'
import { AdminContext } from '../../Context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

    const navigate = useNavigate();
  const [state, setState] = useState('Admin')
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { setAToken, backendUrl } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (state === 'Admin') {
        const { data } = await axios.post(
          backendUrl + '/api/admin/login',
          { email, password }
        )

        if (data.success) {
          
          localStorage.setItem("aToken", data.token)
          setAToken(data.token)
          toast.success("Login successful")
          navigate("/dashboard")

        } else {
          toast.error(data.message)
        }

      } else {
        toast.error("Invalid user type")
      }

    } catch (error) {
      console.error(error)
      toast.error("Something went wrong. Please try again.")
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className="login-container">
      <div className="login-card">

        <div className="welcome-section">
          <div className="logo">
            <span className="logo-text">Master Chiefs Kitchen</span>
          </div>

          <h1 className="welcome-title">Welcome Back!</h1>
          <p className="welcome-subtitle">
            To keep connected with us<br />
            please login with your personal info
          </p>

          <div className="social-links">
            <span>LOREM IPSUM</span>
            <span className="separator">|</span>
            <span>LOREM IPSUM</span>
          </div>
        </div>

        <div className="form-section">
          <h2 className="form-title">Welcome</h2>
          <p className="form-subtitle">Login in to your account to continue</p>

          <div className="form-wrapper">

            <div className="input-group">
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="Email"
                className="input-field"
              />
            </div>

            <div className="input-group">
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Password"
                className="input-field"
              />
            </div>

            <button type="submit" className="login-btn">LOGIN</button>

          </div>
        </div>

      </div>
    </form>
  )
}

export default Login
