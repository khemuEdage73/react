import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Layout from "./Layout";
import Notes from "./Notes";
import AddNotes from "./AddNotes";
import Note from "./Note";
import NotFound from "./NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/add" element={<AddNotes />} />
          <Route path="/notes/:id" element={<Note />} />
        </Route>
        <Route path="/*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
