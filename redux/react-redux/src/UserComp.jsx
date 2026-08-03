import { useDispatch, useSelector } from 'react-redux'
import { fetchUserStart, fetchUserSuccess, fetchUserFail, fetchUser } from './actions_async'

const UserComp = () => {
    const dispatch= useDispatch();
    console.log("dispatch", dispatch)

    const {user, loading, error} = useSelector((state)=>state)

  return (
    <div>
      <h2>Fetch user(Thunk)</h2>
      <button onClick={()=>dispatch(fetchUser(1))}>Load User</button>

      {loading && <p>Loading....</p>}
      {error && <p>Error...</p>}

      {user && (
        <table border={1}>
            <tbody>
                <tr>
                    <td>Name:</td>
                    <td>{user.name}</td>
                </tr>
                 <tr>
                    <td>Email:</td>
                    <td>{user.email}</td>
                </tr>
                 <tr>
                    <td>Phone:</td>
                    <td>{user.phone}</td>
                </tr>
            </tbody>
        </table>
      )}

    </div>
  )
}

export default UserComp
