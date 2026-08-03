import  { useContext } from "react";
import UserContext from "./UserContext";

const UserCard = () => {
  const { username, setUsername } = useContext(UserContext);
  return (
    <div>
      <p>Hello, {username}</p>

      <button
        className="btn btn-primary btn-sm me-2"
        onClick={() => setUsername("Bob")}
      >
        Switch to BOB
      </button>

      <button
        className="btn btn-secondary btn-sm"
        onClick={() => setUsername("sam")}
      >
        Switch to Sam
      </button>
    </div>
  );
};

export default UserCard;
