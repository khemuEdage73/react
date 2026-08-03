import React ,{useState, useCallback}from 'react'
import Child from './Child'

const Parent = () => {
 const [count, setCount] = useState(0)
 const [items, setItems] = useState([]);

 const handleAdd = useCallback(() =>{
    setItems(prev => [...prev, `Item ${prev.length + 1}`])
 }, [])
  return (
    <div>
      <button onClick={() => setCount(count+1)}>Count:{count}</button>
      <Child onAdd={handleAdd}/>
      <p>{items.map((it) => (
        <li key={it}>{it}</li>
      ))}</p>
    </div>
  )
}

export default Parent
