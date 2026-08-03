import  {useState, useMemo} from 'react'
import Child from './Child'

const Parent = () => {
    const [count, setCount] = useState(0)
  const fruits = useMemo(() =>{
    return ['apple', 'banana']}, []);

  return (
    <div>
      <button onClick={() => setCount(count + 1)} >Count: {count}</button>
      <Child  fruits={fruits}/>
    </div>
  )
}

export default Parent

// without useMemo child re-renders on every click on count even though array content are same.
// react creates new array on each render. and react compares arrays using reference.
// so it sees different array each time and reders the child