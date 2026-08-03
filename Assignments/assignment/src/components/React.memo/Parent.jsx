import { useCallback, useState, useMemo } from "react"
import Child from "./Child"

const Parent = () => {
    const [count, setCount] = useState(0)


    const style = useMemo(()=>{
         return { color: "red"} 
    },[])
   

    const handleClick = useCallback(()=>{
       console.log("Child button clicked")
    },[])

   
  return (
    <div>
      <button onClick={()=>setCount(count+1)}>count:{count}</button>
      <Child style={style} handleClick={handleClick}/>
    </div>
  )
}

//Every time the parent renders, a brand-new object is created in memory.
// Although the contents are the same, its reference is different. for object and arrays js compares the reference not the value


// Without useMemo, a new object is created on every render.


// handleClick is a function.
// Without useCallback, a new function is created on every render.

// useMemo keeps the same object reference.
// useCallback keeps the same function reference.
//
// Because BOTH references stay the same, React.memo sees that
// none of the props have changed and skips re-rendering the child.

// If only useMemo were used:
// - style would be stable.
// - handleClick would still be a new function.
// - React.memo would re-render the child.
//
// If only useCallback were used:
// - handleClick would be stable.
// - style would still be a new object.
// - React.memo would still re-render the child.
//
// Both useMemo and useCallback are required because React.memo
// checks every prop. If even one prop has a new reference,
// the child component re-renders.

export default Parent
