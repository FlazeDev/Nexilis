import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import Timer from './timer.jsx'
import Tasks from './tasks.jsx'
import Analytics from './analytics.jsx'
import './main.css'


function App(){
  const [viewMode, setViewMode] = useState('Panel')
  const [tasksDone, setTasksDone] = useState({})
  const today = new Date().toLocaleDateString("en-CA");

  function onMoveClick(name){
    setViewMode(name)
  }

  function onTaskDone(date){
    setTasksDone(
      (prev) => ({
        ...prev,
        [date] : (prev[date] || 0) + 1,
      })
    );
    alert(tasksDone[today])
  }

  if (viewMode === 'Panel'){
    return(
      <StrictMode>
        <Tasks onMoveClick={onMoveClick} viewMode={viewMode} onTaskDone={onTaskDone}/>
        <Analytics onMoveClick={onMoveClick} viewMode={viewMode} tasksDone={tasksDone}/>
        <Timer onMoveClick={onMoveClick} viewMode={viewMode}/>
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
        <Tasks onMoveClick={onMoveClick} viewMode={viewMode} onTaskDone={onTaskDone}/>
      </StrictMode>
    )
  }
  else if (viewMode === 'Analytics'){
    return(
    <StrictMode>
      <Analytics onMoveClick={onMoveClick} viewMode={viewMode} tasksDone={tasksDone}/>
    </StrictMode>
    )
  }
}

createRoot(document.getElementById('root')).render(
    <App />
)
