import React, { useContext } from "react";
import UserContext from "./UserContext";

function UserCard() {
  const { username, setUsername } = useContext(UserContext);
  return (
    <div className="text-center mt-2">
      <p>
        {" "}
        <strong> Logged in user as : {username} </strong>{" "}
      </p>
      <button
        className="btn btn-primary btn-sm me-2"
        onClick={() => {
          setUsername("Bob");
        }}
      >
        Switch to Bob
      </button>
      <button
        className="btn btn-primary btn-sm"
        onClick={() => {
          setUsername("sam");
        }}
      >
        Switch to Sam
      </button>
    </div>
  );
}

export default UserCard;
