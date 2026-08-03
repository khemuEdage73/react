import { useState, useEffect, useRef} from 'react'

const Stopwatch = () => {
    const [seconds, setSeconds] = useState(0);
    const timerId = useRef(null);
   
    const start = () =>{
        if(timerId.current !== null) return;
       timerId.current = setInterval(() =>{
            setSeconds(prev => prev + 1)
        },1000)
    }

    const stop = () =>{
           clearInterval(timerId.current);
           timerId.current = null
    }

    const reset = () =>{
        stop();
        setSeconds(0);
    }

    useEffect(() =>{
        return ()=> clearInterval(timerId.current);
    })

  return (
    <div>
      <h3>Stopwatch</h3>
      <h1>{seconds}</h1>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Stopwatch
