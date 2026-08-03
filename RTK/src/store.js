import { configureStore } from "@reduxjs/toolkit";
import  userReducer  from "./userSlice"
import txnReducer from "./txnSlice"
import usersReducer from "./usersSlice"
const store =  configureStore({
    reducer:{
        user: userReducer,
        txn: txnReducer,
        users: usersReducer
    },
})

export default store