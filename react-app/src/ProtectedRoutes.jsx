import { Navigate } from "react-router-dom"

const ProtectedRoutes = ({isLoggedIn, children}) => {
     
        if(isLoggedIn){
            return children
        }
  return <Navigate to="/login" />
}

export default ProtectedRoutes
