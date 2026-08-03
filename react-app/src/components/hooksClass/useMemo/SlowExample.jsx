import React,{useState, useMemo } from 'react'


const  slowDouble = (num ) =>{
    console.log("Running the slow calc");
    const start = Date.now()
    while(Date.now - start < 1000){}
      return num * 2
    
}



const SlowExample = () => {
  
   const [number, setNumber] = useState(1);
   const [dark, setDark] = useState(false);
  const doubled =  useMemo(()=>slowDouble(number),[number]);
  console.log("toggle state", dark);

  const theme = {
    backgroundColor: dark ? "#000 ": "#fff",
    color: dark ? "#fff ": "#000",
    padding: "1rem"
  }
  return (
    <div style={theme}>
      <input type="number" value={number} onChange={(e) =>setNumber(e.target.value) } />
      <h2>Double: {doubled}</h2>
      <button onClick={()=>setDark(!dark)}>Toggle theme</button>
    </div>
  )
}

export default SlowExample
