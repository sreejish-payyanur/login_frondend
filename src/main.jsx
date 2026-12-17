import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Signuppage } from '../pages/Signuppage'
import { Loginpage } from '../pages/Loginpage'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Signuppage/>}/>
      <Route path='/login' element={<Loginpage/>}/>
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
