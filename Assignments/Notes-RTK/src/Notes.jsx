import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Notes = () => {
    const notes = useSelector((state) => state.notes)


 const style = {
    display: "inline-block",
    width: "200px",
    height: "100px",
    border: "1px solid black",
    padding: "12px",
    margin: "12px",
  };
  return (
    <div>
      <h2 className="text mt-2">All Notes</h2>
      {notes.map((note) => {
        return (
          <div style={style} key={note.id}>
            <h3>{note.title}</h3>
            <Link to={`/notes/${note.id}`}>View Note</Link>
          </div>
        );
      })}
    </div>
  )
}

export default Notes
