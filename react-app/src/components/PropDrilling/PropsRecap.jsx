import React from 'react'


function Greetings({name}){
    return <h4>Hello, {name}</h4>
}

const PropsRecap = () => {
    const name = 'nitin'
  return (
    <div>
        <h3>props recap</h3>
        <Greetings  name={name}/>
    </div>
  )
}

export default PropsRecap
