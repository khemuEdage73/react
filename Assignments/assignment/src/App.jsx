/* eslint-disable no-unused-vars */
import Characters from "./components/assignment/Characters"
import FilterArray from "./components/useMemo/FilterArray"
import Parent from "./components/useMemo/Parent"
import Previous from "./components/useRef/Previous"
import ParentMemo from "./components/React.memo/Parent"
import TodoItem from "./components/useCallback/TodoItem"
import Users from "./components/useEffect/Users"


import { Routes, Route } from "react-router-dom"
import { lazy, Suspense } from "react"
import Layout from "./Notes-app/Layout"
import Home from "./Notes-app/Home"
import Notes from "./Notes-app/Notes"
const  AddNote = lazy(()=> import("./Notes-app/AddNote"));
import Note from "./Notes-app/Note"
import { useState } from "react"
import NotFound from "./Notes-app/NotFound"


const initialNotes = [
  { id: 1, title: "First note", body: "This is my first note." },
  { id: 2, title: "Shopping", body: "Milk, eggs, bread." },
];

function App() {
 const [allNotes, setAllNotes] = useState(initialNotes);

  return (
    <>
    {/* assignment 1  */}
    {/* <Characters />  */}

    {/* Q1 previous value tracker (useRef) */}
    {/* <Previous /> */}

   {/* Q2 useMemo */}
   {/* <FilterArray /> */}

   {/* Q3 useMemo  */}
   {/* <Parent /> */}

   {/* Q4 and Q5 React.memo  useMemo and useCallback together */}
   {/* <ParentMemo /> */}



   {/* Q6  useCallback  */}
    {/* <TodoItem /> */}

    {/* Q7 select and search users */}
    {/* <Users /> */}

    {/* Notes App */}
    <Suspense fallback={ <h2>Loading....</h2> }>
    <Routes>
      <Route path="/" element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="/notes" element={<Notes allNotes={allNotes} />} />
      <Route path="/notes/:id" element={<Note allNotes={allNotes} setAllNotes={setAllNotes}  />} />
      <Route path="/add" element={<AddNote setAllNotes={setAllNotes} />} />
      </Route>
      <Route path="/*" element={<NotFound />} />
    </Routes>
    </Suspense>
    </>
  )
}

export default App
