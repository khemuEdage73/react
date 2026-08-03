import { createSlice } from "@reduxjs/toolkit";


const initialState = [
  { id: 1, title: "First note", body: "This is my first note." },
  { id: 2, title: "Shopping", body: "Milk, eggs, bread." },
];


const notesSlice = createSlice({
    name: "notes",
    initialState,
    reducers:{
        addNote(state, action){
            state.push(action.payload)
        },
        deleteNote(state, action){
         return   state.filter((note)=> note.id != action.payload)
        }
    }
})

export default notesSlice.reducer
export const {addNote, deleteNote} = notesSlice.actions