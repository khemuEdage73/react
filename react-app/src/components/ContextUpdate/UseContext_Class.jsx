import  { useState } from 'react'
import UserCard from './UserCard'
import UserContext from './UserContext'

const UseContext_Class = () => {
    const [username, setUsername] = useState("Sam");
  return (
    <div>
        <h3 className='text-primary'>Context API with Objects</h3>
        <UserContext.Provider value={{username, setUsername}}>
          <UserCard />
        </UserContext.Provider>
    </div>
  )
}

export default UseContext_Class
