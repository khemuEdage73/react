import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import './store'
import Account from'./Account'
import Form from './Form'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


function App() {


  return (
    <div className='text-center mt-4'>
      <Form />
     <Account />
    </div>
  )
}

export default App
