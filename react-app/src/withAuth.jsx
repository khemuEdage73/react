import { Navigate } from "react-router-dom"

const withAuth = (Component) => {

    return (props)=>{
const isLoggedIn = false;

    if(isLoggedIn){
        return <Component {...props} />
    }
  return (
   <Navigate to="/login" replace />
  )
    }
    
}

export default withAuth
