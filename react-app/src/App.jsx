/* eslint-disable no-unused-vars */

import './App.css'
import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import ProtectedRoutes from './ProtectedRoutes';
import Parent from './React.memo/Parent';
import Todos from './useCallback/Todos';
import Users from './useEffect/Users';

const Home = lazy(()=> import("./reactRouter/Home"));
const Users = lazy(()=> import("./reactRouter/Users"));
const About = lazy(()=> import("./reactRouter/About"));
const Login = lazy(()=> import("./Login"));
const NotFound = lazy(()=> import("./NotFound"));
const Layout = lazy(()=> import("./Layout"));
const UseEffect_API = lazy(()=> import("./components/useEffect_class/UseEffect_API"));
// import Home from './reactRouter/Home'
// import Users from "./reactRouter/Users"
// import About from "./reactRouter/About"
// import Login from './Login'
// import NotFound from './NotFound'
// import Layout from './Layout'
// import UseEffect_API from './components/useEffect_class/UseEffect_API'

// import Previous from './useRef/Previous'
// import FilterArray from './useMemo/FilterArray'
// import Parent from './useMemo/Parent'

function App() {
  // const isLoggedIn = true;
  return (
    <>
    
    {/* <Suspense fallback={<h2>Loading....</h2> }>
    <Routes>
  
        {/* <div className='card p-4 mb-4'> <Characters /></div>  */}
    
      {/* <Previous /> //useMemo */}

      {/* <FilterArray /> */}

      {/* <Parent /> */}
      {/* <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='/users' element={
        <ProtectedRoutes isLoggedIn={isLoggedIn}>
        <Users />
        </ProtectedRoutes>
        } />
      <Route path='/about' element={<About />} />
      <Route path='/users/:id' element={<UseEffect_API />} />
      <Route path='/login' element={<Login />} />
      <Route path='/*' element={<NotFound />} />
      </Route>
    </Routes>
    </Suspense> */} 

    {/* <Parent /> */}
    {/* <Todos /> */}
    <Users />
    </>
  )
}


export default App
