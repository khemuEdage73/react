import  { useCallback, useEffect, useState, useMemo } from 'react'
import UserCard from './UserCard';

const URL = "https://jsonplaceholder.typicode.com/users"

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true)
  const [isError, setIsError] = useState({status:false, msg:""})
  const [selectedUser, setSelectedUser] = useState(null)

    const fetchUsers = async(apiUrl) =>{
        try {
            setIsLoading(true)
            const res = await fetch(apiUrl)
            if(!res.ok){
                throw new Error("Request failed")
            }

            const data = await res.json()
            setUsers(data)
            setIsError({status: false, msg: ''})
        } catch (error) {
            setIsError({status:true, msg:error.message})
        }finally{
            setIsLoading(false)
        } 

    }

    const filteredUsers = useMemo(() =>{
        console.log("filtering users")
        return users.filter((user) =>
            user.name.toLowerCase().includes(search.toLowerCase())
        )
    }, [users, search])

    const handleSelect = useCallback((user) =>{
         setSelectedUser(user)
    },[])

    useEffect(()=>{
       // eslint-disable-next-line react-hooks/set-state-in-effect
       fetchUsers(URL);
    },[])

    if(isLoading){
        return <h1>Loading...</h1>
    }

    if(isError.status){
        return <h1>{isError.msg}</h1>
    }

  return (
    <div>
      <h2>User List</h2>

      <input type="text"
      value={search}
      onChange={(e)=>setSearch(e.target.value)} />

      <h3>
        selected:
        {selectedUser ? selectedUser.name : ""}
      </h3>

     {
        filteredUsers.map((user)=>(
            <UserCard key={user.id}  user={user} onSelect={handleSelect} />
        ))
     }
    </div>
  )
}

export default Users
