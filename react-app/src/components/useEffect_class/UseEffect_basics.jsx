import { useEffect, useState } from 'react'

const UseEffect_basics = () => {
    const [count, setCount] = useState(0);
    const[toggle, setToggle] = useState(true)
    const [pageWidth, setPageWidth] = useState(window.innerWidth)
    
  
   useEffect(()=>{
    
    const resizeHandler = ()=>{
        setPageWidth(window.innerWidth);
    }

    window.addEventListener("resize", resizeHandler)
    console.log("Hello from useEffect");

    return ()=>{
        console.log("removing....");
        window.removeEventListener("resize", resizeHandler)
    }
   });

  return (
    <div>
      <h2>UseEffect</h2>
      <h2 onClick={() =>setToggle(!toggle)}>{toggle ? 'Open' : 'close'}</h2>
      <h3>{count}</h3>
      <button onClick={()=>setCount(count + 1)}>Increment</button>
      <h3>{pageWidth}</h3>
    </div>
  )
}



export default UseEffect_basics
