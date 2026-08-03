import { useDispatch, useSelector } from "react-redux"
import { fetchUsers } from "./usersSlice"

const Users = () => {
    const dispatch = useDispatch()

    const handleLoad = () =>{
      dispatch(fetchUsers())
    }

    const users = useSelector((state) => state.users.users);
    const status = useSelector((state) => state.users.status);
    const error = useSelector((state) => state.users.error);

    if(status === "loading"){
        return <h2>Loading.....</h2>
    }

    if(status === "error"){
        return <h2>{error}</h2>
    }

  return (
    <div className="container mt-4">
        <h2 className="text text-primary text-center"> Users Data - RTk</h2>
        <div className="text-center mb-4">
            <button className="btn btn-primary" onClick={handleLoad}>Load Users</button>
        </div>
        <table className="table table-bordered">
            <thead>
                <tr>
                    <th>Id</th><th>Name</th><th>Email</th><th>Phone</th>
                </tr>
            </thead>
            <tbody>
             {users.map((user) =>(
                <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                </tr>
             ))}
            </tbody>
        </table>
    </div>
  )
}

export default Users
