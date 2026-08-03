
import { useContext } from 'react'
import UserContext from './UserContext'

const UserCard = () => {
    const username = useContext(UserContext)
  return (
    <div>
      <p><strong>Logged in as: {username}</strong></p>
    </div>
  )
}

export default UserCard
