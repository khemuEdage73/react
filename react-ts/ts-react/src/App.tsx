
import './App.css'
import Greetings from './components/Greetings'
import Counter from './components/Counter'
import EventsDemo from './components/EventsDemo'
import NameList from './components/NameList'

function App() {
  return (
    <>
     <Greetings name='sam'  />
     <hr />
     <Counter />
     <hr />
     <EventsDemo />
     <hr />
     <NameList title="My names"/>
    </>
  )
}

export default App
