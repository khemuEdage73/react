import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    transactions:[]
}

const txnSlice = createSlice({
    name: "txn",
    initialState,
    reducers:{
        addtxn(state, action){
            state.transactions.push(action.payload)
        },
        removetxn(state, action){
            state.transactions.splice(action.payload, 1)
        },
        clearAll(state){
            state.transactions=[]
        }
    }
});

export default txnSlice.reducer

export const {addtxn, removetxn, clearAll} = txnSlice.actions