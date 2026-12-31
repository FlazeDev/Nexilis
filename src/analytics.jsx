import "./analytics.css";
import { useState, useEffect} from "react";

function Analytics({onMoveClick, viewMode, tasksDone}){
    const [moveText, setMoveText] = useState(viewMode === 'Analytics' ? 'CLOSE' : 'FULL')
    const today = new Date().toLocaleDateString("en-CA");

    function handleMoveClick(){
    if (moveText==='FULL'){
      setMoveText('CLOSE')
      onMoveClick("Analytics")
    }
    else{
      setMoveText('FULL')
      onMoveClick('Panel')
    }
  }

    function setColor([date, count]){
        if (count === 1) return 'bg-brand-accent/20';
        if (count >= 3) return 'bg-brand-accent/40';
        if (count >= 6) return 'bg-brand-accent/60';
        if (count >= 9) return 'bg-brand-accent/80';
        if (count >= 12) return 'bg-brand-accent';
  }

  function displayConsistency(date){
    const monthTasks = Object.entries(tasksDone).filter(([dateKey]) => dateKey.slice(0, 7) === today.slice(0, 7));

    return(
        monthTasks.map((entry) => (
            <button 
                key={entry[0]} 
                className={'Consistency-Button ' + setColor(entry)}
            >
            </button>
        ))
    )
  }

    
    
    
    return(
        <div className='Card'>
            <h1 className='Header'>Analytics</h1>
            <hr className='Header-Line'/>
            <div className="Consistency">
                {displayConsistency(today)}
            </div>
        </div>
    )
}

export default Analytics;