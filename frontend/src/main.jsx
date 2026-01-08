import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { CartProvider } from './Context/CartContext.jsx'
import EmailContextProvider from './Context/EmailContext.jsx'

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
   <CartProvider>
    <EmailContextProvider>
    <App />
    </EmailContextProvider>
    </CartProvider>
    </BrowserRouter>
  
)
