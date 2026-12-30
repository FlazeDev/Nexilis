import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Timer from './timer.jsx'
import Tasks from './tasks.jsx'
import './main.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tasks/>
    <Timer/>
    <Timer/>
  </StrictMode>,
)
