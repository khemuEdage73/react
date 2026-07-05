import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Counter from './Counter'
import Layout from './Layout'
import UserContext from './UserContext'
import GlobalContext from './GlobalContext'

function App() {
  const [username, setUsername] = useState("sam");
  return (
    <>
     {/* <Counter /> */}
    <UserContext.Provider value = {{username, setUsername}} >
     <Layout />
     </UserContext.Provider>
     <GlobalContext />
    </>
  )
}

export default App
