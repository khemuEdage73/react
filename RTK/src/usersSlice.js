import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

const initialState={
    users: [],
    status: "idle",
    error:null,
}

 export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () =>{
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await res.json()
        return data
    }
)

const usersSlice = createSlice({
    name:"users",
    initialState,
    reducers:{},
    extraReducers:(builder) =>{
        builder.addCase(fetchUsers.pending, (state)=>{
            state.status = "loading"
        }),
        builder.addCase(fetchUsers.fulfilled, (state, action) =>{
            state.status = "completed",
            state.users = action.payload
        }),
        builder.addCase(fetchUsers.rejected, (state, action) =>{
            state.status="error",
            state.error = action.error.message
        })
    }
})

export default usersSlice.reducer