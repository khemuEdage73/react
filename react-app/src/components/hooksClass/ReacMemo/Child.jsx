import React from 'react'

const Child = React.memo(({onAdd}) => {
    console.log("Child rendered");
  return (
    <div>
      <button onClick={onAdd}>AddItem</button>
    </div>
  )
})

export default Child
