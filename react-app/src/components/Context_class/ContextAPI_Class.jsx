
import Layout from './Layout'
import UserContext from './UserContext'

const ContextAPI_Class = () => {
    const username = "Vikram"
  return (
    <div>
        <h3>ContextAPI_Class</h3>
    <UserContext.Provider value={username} >
      <Layout />
    </UserContext.Provider>
    </div>
  )
}

export default ContextAPI_Class
