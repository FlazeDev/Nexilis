import './timer.css'
import { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';



function Timer() {
  const [status, setStatus] = useState('idle');
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState({
    focus: 25,
    break: 5
  })

  function handleFocusClick() {
    setStatus(status === 'idle' ? 'focus' : 'idle');
    setTime(status === 'idle' ? 25 * 60 : 0);
  }
  
  function handleInputChange(event){
    const name = event.target.name;
    const value = event.target.value;
    if (name === 'Focus') {
      setDuration((prev) => {
      })
    }
  }

  useEffect(() => {
    if (status === 'idle') return;
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <=1) {
          if (status === 'focus') {
            setStatus('break');
            return 5 * 60;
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
    <div className="Timer">
      <h1 className='Timer-Header'>Timer</h1>
      <hr className='w-full border-t-2 border-brand-main absolute top-20 '/>
      <div style = {{width: 200, height: 200}}>
        <CircularProgressbar
          value={time}
          maxValue={status === 'focus' ? 25 * 60 : 5 * 60}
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
  )
}

export default Timer;