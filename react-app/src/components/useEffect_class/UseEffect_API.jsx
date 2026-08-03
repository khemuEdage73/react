import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

// const URL = `https://jsonplaceholder.typicode.com/users/${id}`;

const UseEffect_API = () => {
  const {id} = useParams();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isError, setIsError] = useState({ status: false, msg: "" });

  const fetchUsers = async (apiUrl) => {
    setLoading(true);

    try {
      const res = await fetch(apiUrl);
      if (!res.ok) {
        throw new Error("Request Failed");
      }
      const data = await res.json();
      //    console.log(res);
      setUsers(data);
      setIsError({ status: false, msg: "" });
    } catch (error) {
      setIsError({ status: true, msg: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchUsers(`https://jsonplaceholder.typicode.com/users/${id}`);
  }, [id]);

  if (loading) {
    return <h2>Loading......</h2>;
  }

  if (isError.status) {
    return <h3>Something went wrong :{isError.msg}</h3>;
  }

  return (
    <div>
      <h3>Use Effect ex1</h3>
      {/* <ul>
        {users.map((user) => {
          const { id, name, email } = user;
          return (
            <li key={id}>
              <div>{name}</div>
              <div>{email}</div>
            </li>
          );
        })}
      </ul> */}
      <h3>{users.name}</h3>
      <h3>{users.email}</h3>
    </div>
  );
};

export default UseEffect_API;
