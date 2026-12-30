import './timer.css'
import { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';



function Timer({onMoveClick, viewMode}) {
  const [status, setStatus] = useState('idle');
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState({
    focus: 25,
    break: 5
  })
  const [moveText, setMoveText] = useState((viewMode === 'Timer')? 'CLOSE':'FULL')

  function handleFocusClick() {
    setStatus(status === 'idle' ? 'focus' : 'idle');
    setTime(status === 'idle' ? duration.focus * 60 : 0);
  }
  
  function handleInputChange(event){
    const name = event.target.name;
    const value = event.target.value;
    if (/^\d+$/.test(value)){
    if (name === 'Focus') {
        setDuration((prev) => ({
          focus: Number(value),
          break: prev.break
        }))
      }
      else{
        setDuration((prev) => ({
          focus: prev.focus,
          break: Number(value)
        }))
      }
    }
  }

  function handleMoveClick(){
    if (moveText==='FULL'){
      setMoveText('CLOSE')
      onMoveClick("Timer")
    }
    else{
      setMoveText('FULL')
      onMoveClick('Panel')
    }
  }

  useEffect(() => {
    if (status === 'idle') return;
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <=1) {
          if (status === 'focus') {
            setStatus('break');
            return duration.break * 60;
          } else{
            setStatus('idle');
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status]);

  const formattedTime = time !== 0 ?Math.floor(time/60).toString().padStart(2, '0') + ':' + (time%60).toString().padStart(2, '0') : '';

  return (
    <div className="Card">
      <h1 className='Header'>Timer</h1>
      <button 
        className='Move-Button' 
        onClick={() => {
          handleMoveClick();
        }}
      >
        {moveText}</button>
      <hr className='Header-Line'/>
      <div className='scale-125 justify-center items-center flex-col flex gap-4'>
        <div style = {{width: 200, height: 200}}>
          <CircularProgressbar
            value={time}
            maxValue={status === 'focus' ? duration.focus * 60 : duration.break * 60}
            text={formattedTime}
            styles={buildStyles({
              textColor : '#db9d20',
              trailColor : '#21d4b5',
              pathColor : '#db9d20'
            })}
          />
        </div>
        <div className="Timer-Container">
          <button className="Timer-Button" onClick={handleFocusClick}>
            {status === 'idle' ? 'Start Focus' :status === 'break' ? 'Stop Break' : 'Stop Focus'}
          </button>
          <input 
            className='Timer-Input' 
            placeholder='Enter Focus Time'
            name='Focus'
            onChange={handleInputChange}

          />
          <input 
            className='Timer-Input' 
            placeholder='Enter Break Time'
            name='Break'
            onChange={handleInputChange}
          />
        </div>
      </div>
    </div>
  )
}

export default Timer;