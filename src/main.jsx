import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Timer from './timer.jsx'
import Tasks from './tasks.jsx'
import './main.css'


function App(){
  const [viewMode, setViewMode] = useState('Panel')

  function onMoveClick(name){
    setViewMode(name)
  }
  if (viewMode === 'Panel'){
    return(
      <StrictMode>
        <Tasks onMoveClick={onMoveClick} viewMode={viewMode}/>
        <Timer onMoveClick={onMoveClick} viewMode={viewMode}/>
        <Timer/>
      </StrictMode>
    )
  }
  else if (viewMode === 'Timer'){
    return(
      <StrictMode>
        <Timer onMoveClick={onMoveClick} viewMode={viewMode}/>
      </StrictMode>
    )
  }
  else if (viewMode === 'Tasks'){
    return(
      <StrictMode>
        <Tasks onMoveClick={onMoveClick} viewMode={viewMode}/>
      </StrictMode>
    )
  }
}

createRoot(document.getElementById('root')).render(
    <App />
)
