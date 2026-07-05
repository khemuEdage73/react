import React,{useState} from 'react'
import { useDispatch } from 'react-redux'
import { deposit, withdrawAmt, setProfileAcc } from './Actions'

const Form = () => {
    const[amount, setAmount] = useState("")
    const [withdraw, setWithdraw] = useState("")
    const [fullName, setFullName] = useState("")
    const [mobile, setMobile] = useState("")
    const dispatch = useDispatch()
    const handleDeposite = (e) =>{
          e.preventDefault()
        // dispatch({type: 'DEPOSIT', payload: Number(amount)});
        dispatch(deposit(Number(amount)))
        setAmount('')
    }
    const handleWithdraw = (e) =>{
          e.preventDefault()
        // dispatch({type: 'WITHDRAW', payload:Number(withdraw)});
        dispatch(withdrawAmt(Number(withdraw)));
        setWithdraw('')
    }

    const handleSetProfile = (e) => {
      e.preventDefault()
      // dispatch({type: 'SET_PROFILE', payload:{
      //   fullName : fullName,
      //   mobile : mobile
      // }
     
    // })
    dispatch(setProfileAcc(fullName, mobile))
     setFullName("")
     setMobile("")
    }
  return (
    <div>
      <h3>Deposite</h3>
      <form onSubmit={handleDeposite}>
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder='Enter amount'/>
        <button type='submit'>deposite</button>
      </form>
      <h3>Withdraw</h3>
      <form onSubmit={handleWithdraw}>
        <input type="number" value={withdraw} onChange={(e) => setWithdraw(e.target.value)} placeholder='Enter amount'/>
        <button type='submit'>withdraw</button>
      </form>
      <form onSubmit={handleSetProfile}>
        <h3>SetProfile</h3>
        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder='Enter name'/>
        <input type="number" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder='Enter mobile'/>
        <button type='submit'>set profile</button>
      </form>
      <button onClick={() => dispatch({type:'RESET'})}>RESET</button>
    </div>
  )
}

export default Form
