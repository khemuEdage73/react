import { Link } from "react-router-dom";

const Notes = ({ allNotes }) => {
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
      <h2>All Notes</h2>
      {allNotes.map((note) => {
        return (
          <div style={style} key={note.id}>
            <h3>{note.title}</h3>
            <Link to={`/notes/${note.id}`}>View Note</Link>
          </div>
        );
      })}
    </div>
  );
};

export default Notes;
