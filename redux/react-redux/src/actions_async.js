export const fetchUserStart = ()=>({
    type: "FETCH_USER_START"
})

export const fetchUserSuccess = (user) =>({
    type: "FETCH_USER_SUCCESS",
    payload: user
})

export const fetchUserFail = (error) =>({
    type: "FETCH_USER_FAIL",
    payload: error
})



export const fetchUser = (userId) => async(dispatch, getState) =>{
    const currUser = getState().user;
    if(currUser && currUser.id === userId){
        console.log("User already loaded");
        return;
    }
    dispatch(fetchUserStart());
    try {
        let res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        let data = await res.json();
        dispatch(fetchUserSuccess(data))
    } catch (error) {
        dispatch(fetchUserFail(error.message))
    }
}