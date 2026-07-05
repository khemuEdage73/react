import { useState } from 'react'

interface User{
    name: string;
    age?:number
}

const Counter = () => {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('');
    const [user, setUser] = useState< User | null>(null)
    const [items, setItems] = useState<string[]>([])
  return (
    <div>
      <h1>Counter</h1>
      <p>
        {count}
      </p>
      <button onClick={()=>setCount(count+1)}>Count +1</button>
      <p>Name : {name || "(empty)"}</p>
      <button onClick={()=>setName("Sam")}>set Name</button>
      <p>User : {user ? user.name : "no user"}</p>
      <button onClick={()=>setUser({name:'Priya', age:30})}>Load User</button>
      <p>Items: {items.join(',') || 'None'}</p>
      <button onClick={()=>setItems([...items, `item ${items.length +1}`])}>add item</button>
    </div>
  )
}

export default Counter
