import {useState, useRef, useEffect} from 'react'

const Previous = () => {
    const [currValue, setCurrValue] = useState(0)
    const preValue = useRef(null);

    useEffect(()=>{
        preValue.current = currValue
        console.log(preValue.current);
    }, [currValue])
  return (
    <div>
      <input type="number"
      value={currValue}
      onChange={(e) => setCurrValue(e.target.value)} />

      <h3>Current Value: {currValue}</h3>
      
    </div>
  )
}

//if we use the useState to hold the previous value component re-renders once the curr value changes and again re-render prev.current value get updated 

export default Previous
