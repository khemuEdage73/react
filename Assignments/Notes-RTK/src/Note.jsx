import { useSelector } from "react-redux"
import { useParams } from "react-router-dom"
import { deleteNote } from "./notesSlice"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

const Note = () => {
    const {id} = useParams()
    const notes = useSelector((state) => state.notes)
    const singlenote = notes.find((note) => note.id == id)
    const dispatch = useDispatch();
    const navigate = useNavigate();
// console.log(note)
    const handleDelete = () =>{
         dispatch(deleteNote(id));
         navigate("/notes");
    }

     if (!singlenote) {
    return (
      <div>
        <h2>Note not Found</h2>
        <Link to="/notes"> go back to all Notes</Link>
      </div>
    );
  }

    const style = {
    border: "1px solid black",
    margin: "12px",
    padding: "15px",
  };
  return (
    <div>
      <div style={style}>
      <h3>{singlenote.title}</h3>
      <p>{singlenote.body}</p>
      <button className="btn btn-danger ms-2" onClick={handleDelete}>
        Delete Note
      </button>
      <button className="btn btn-dark ms-2" onClick={() => navigate("/notes")}>
        Go Back
      </button>
    </div>
    </div>
  )
}

export default Note
