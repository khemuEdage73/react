import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "./notesSlice";
import {  useNavigate } from "react-router-dom";

const AddNotes = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();


const handleAdd = ()=>{


if(!title.trim() || !body.trim()){
    return (
        alert("Enter all fields")
    )
}

 dispatch(addNote({
    id: Date.now(),
    title,
    body
 }));
 navigate("/notes");
 setTitle("");
 setBody("");
}
const style ={
    border :"none",
}

const titleStyle ={
    border:"none",
    borderBottom:"1px solid black"
}
  return (
    <div className="ms-2">
      <h3 className="text mt-4">Add Notes</h3>

      <input
        type="text"
        value={title}
        style={titleStyle}
        className="input me-2"
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
      />

      <input
        type="text"
        className="input-group input-group-lg mt-4"
        style={style}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Enter body"
      />

      <button className="btn btn-dark ms-2 mt-4" onClick={handleAdd}>Add Note</button>
    </div>
  );
};

export default AddNotes;
