import React from 'react'

const EventsDemo = () => {
function handleSubmit(e:React.FormEvent<HTMLFormElement>){
e.preventDefault()
console.log("submitted")
}

function handleChange(e:React.ChangeEvent<HTMLInputElement, HTMLInputElement>){
    console.log(e.target.value)
}

function handleClick(e:React.MouseEvent<HTMLButtonElement>){
    console.log("clicked", e)
}

  return (
    <form onSubmit={handleSubmit}>
      <h3>Events</h3>
      <input type="text" onChange={handleChange} placeholder='type here' />
      <button type='button' onClick={handleClick}> click me</button>
      <button type='submit' >submit</button>
    </form>
  )
}

export default EventsDemo
