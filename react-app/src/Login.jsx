import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();
    const handleLogin = () =>{
        const success = true;
        if(success){
         navigate("/");
         
        }
    }
  return (
    <div>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Login
