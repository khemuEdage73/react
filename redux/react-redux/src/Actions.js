

export const deposit = (amount) => ({
  type: "DEPOSIT",
  payload: amount,
});

export const withdrawAmt = (amount) => (
    {
        type: 'WITHDRAW',
        payload: amount
    }
)


export const setProfileAcc = (fullName, mobile) =>(
    {
        type: 'SET_PROFILE',
        payload : {fullName, mobile}
    }
)

export const resetAc = () =>(
    {
        type: 'RESET'
    }
)