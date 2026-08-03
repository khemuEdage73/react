import { Link } from "react-router-dom"
const Home = () => {
  return (
    <div>
      <h1 className="mt-4">Welcome to Notes App</h1>
      <Link to="/notes">Go to All Notes</Link>
    </div>
  )
}

export default Home
