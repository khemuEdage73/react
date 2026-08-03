import React from 'react'

const Child = React.memo(({style, handleClick}) => {
    console.log("Child");
  return (
    <div style={style}>
      <button onClick={handleClick} >Click me</button>
    </div>
  )
})

export default Child
