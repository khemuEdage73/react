import React,{useRef} from 'react'

const UserCard = React.memo(({ user, onSelect}) => {
    const renderCount = useRef(0)
    
    renderCount.current++;

    console.log(`${user.name} rendered ${renderCount.current} times`);
  return (
    <div style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px"
    }
    }>
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={()=>onSelect(user)}>Select</button>
    </div>
  )
})

export default UserCard
