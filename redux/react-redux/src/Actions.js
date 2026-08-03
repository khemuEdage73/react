//action creators => simple function - returns action object

export const deposite = (amount) => ({
  type: "DEPOSITE",
  payload: amount,
});

export const withdraw = (withdrawAmt) => ({
  type: "WITHDRAW",
  payload: withdrawAmt,
});

export const setProfile = (fullName, mobile) => ({
  type: "SET_PROFILE",
  payload: {
    fullName,
    mobile,
  },
});

export const addTxn = (amt, type, date)=>({
  type: "ADD",
  payload: { 
    amt, type, date 
},
});
