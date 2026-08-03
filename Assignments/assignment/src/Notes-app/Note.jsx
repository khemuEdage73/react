import { useParams } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";

const Note = ({ allNotes, setAllNotes }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const filterNote = allNotes.find((note) => note.id === Number(id));

  const handleDelete = () => {
     setAllNotes((prev) =>
    prev.filter((note) => note.id !== Number(id)))

    navigate("/notes");
  };

  if (!filterNote) {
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
    <div style={style}>
      <h3>{filterNote.title}</h3>
      <p>{filterNote.body}</p>
      <button className="btn btn-danger ms-2" onClick={handleDelete}>
        Delete Note
      </button>
      <button className="btn btn-dark ms-2" onClick={() => navigate("/notes")}>
        Go Back
      </button>
    </div>
  );
};

export default Note;
