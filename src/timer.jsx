import './timer.css'
import { useState, useEffect } from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';



function Timer() {
  const [status, setStatus] = useState('idle');
  const [time, setTime] = useState(0);

  function handleFocusClick() {
    setStatus(status === 'idle' ? 'focus' : 'idle');
    setTime(status === 'idle' ? 25 * 60 : 0);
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
      <div style = {{width: 200, height: 200}}>
        <CircularProgressbar
          value={time}
          maxValue={status === 'focus' ? 25 * 60 : 5 * 60}
          text={formattedTime}
        />
      </div>
      <div className="Timer-Container">
        <button className="timer-button" onClick={handleFocusClick}>
          {status === 'idle' ? 'Start Focus' :status === 'break' ? 'Stop Break' : 'Stop Focus'}
        </button>
      </div>
    </div>
  )
}

export default Timer;