import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddNote = ({ setAllNotes }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setAllNotes((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        body,
      },
    ]);
    setTitle("");
    setBody("");

    navigate("/notes");
  };

  return (
    <div>
      <h3>Add Note</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter title"
        />

        <input
          type="text"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Enter body"
        />

        <button className="btn btn-dark">Add Note</button>
      </form>
    </div>
  );
};

export default AddNote;
