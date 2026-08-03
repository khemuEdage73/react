import "./store"

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Account from "./Account";
import Form from "./Form";
import UserComp from "./UserComp";


function App() {


  return (
    <div className='text-center mt-4'>
      <h3 className="display-4">Hello, Welcome</h3>
      {/* <Form />
      <Account /> */}
      <UserComp />
    </div>
  )
}

export default App
