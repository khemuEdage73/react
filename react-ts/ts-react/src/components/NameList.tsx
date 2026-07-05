import React, { useState } from 'react'
interface NameListProps{
    title:string;
}

const NameList = ({title} : NameListProps) => {
    const [input, setInput] = useState("")
    const [names, setNames] = useState<string[]>([])
    
    function handleChange(e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
        setInput(e.target.value);
    }
    function addName(){
        if(input.trim()){
            setNames([...names, input])
        }
        setInput("")
    }
  return (
    <div>
      <h2>{title}</h2>
      <input value={input} onChange={handleChange} />
      <button onClick={addName}>Add name</button>
      <ul>
        {names.map((n, idx)=>(
            <li key={idx}>{n}</li>
        ))}
      </ul>
    </div>
  )
}

export default NameList
