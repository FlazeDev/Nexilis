import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Timer from './timer.jsx'
import './main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Timer />
    <Timer />
    <Timer />
  </StrictMode>,
)
