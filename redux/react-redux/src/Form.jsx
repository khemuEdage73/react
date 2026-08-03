import { useState } from "react";
import { useDispatch } from "react-redux";
import { deposite, setProfile, withdraw, addTxn } from "./actions";

const Form = () => {
  const [amount, setAmount] = useState("");
  const [withdrawAmt, setWithdrawAmt] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [txnAmt, setTxnAmt] = useState("");
  const [txnType, setTxnType] = useState("");
  const [txndate, setTxndate] = useState("");
  const dispatch = useDispatch();


  const handleDeposit = (e) => {
    e.preventDefault();
    // dispatch({ type: "DEPOSITE", payload: Number(amount) });
    dispatch(deposite(Number(amount)))
    setAmount("");
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    // dispatch({ type: "WITHDRAW", payload: Number(withdrawAmt) });
    dispatch(withdraw(withdrawAmt));
    setWithdrawAmt("");
  };

  const handleProfile = (e) => {
    e.preventDefault();
    // dispatch({
    //   type: "SET_PROFILE",
    //   payload: { fullName, mobile: Number(mobile) },
    // });
    dispatch(setProfile(fullName, Number(mobile)))
    setFullName("");
    setMobile("");
  };

  const handleAddTxn = (e) =>{
    e.preventDefault()
    dispatch(addTxn(Number(txnAmt), txnType, txndate))
      setTxnAmt("");
      setTxndate("");
  }
  return (
    <div>
      <h3>Deposit</h3>
      <form onSubmit={handleDeposit}>
        <input
          type="text"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <button type="submit">Deposit</button>
      </form>
      <h3>Withdraw</h3>
      <form onSubmit={handleWithdraw}>
        <input
          type="text"
          placeholder="Enter amount"
          value={withdrawAmt}
          onChange={(e) => setWithdrawAmt(e.target.value)}
        />

        <button type="submit">WithDraw</button>
      </form>
      <h3>Set Profile</h3>
      <form onSubmit={handleProfile}>
        <input
          type="text"
          placeholder="Enter fullname"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <button type="submit">Set Profile</button>
      </form> <br />
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>

      <form onSubmit={handleAddTxn}>
        <h2>add Txn</h2>
       <input type="number"
       value={txnAmt}
       onChange={(e)=>setTxnAmt(e.target.value)}
       placeholder="Enter amount"
       />
       <select value={txnType} onChange={(e)=>setTxnType(e.target.value)} >
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
       </select>
        
        <input type="date"
       value={txndate}
       onChange={(e)=>setTxndate(e.target.value)}
       placeholder="Enter amount"
       />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default Form;
