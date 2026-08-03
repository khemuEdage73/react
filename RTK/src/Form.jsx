import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  updateFullName,
  updateMobile,
  deposit,
  withdraw,
  reset,
} from "./userSlice";
import { addtxn, removetxn, clearAll } from "./txnSlice";

const Form = () => {
  const [amount, setAmount] = useState("");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");

  const dispatch = useDispatch();

  const handleDeposit = () => {
    dispatch(deposit(Number(amount)));
    dispatch(
      addtxn({
        amount: Number(amount),
        type: "credit",
        date: new Date().toLocaleDateString(),
      }),
    );
    setAmount("");
  };

  const handleWithdraw = () => {
    dispatch(withdraw(Number(amount)));
    dispatch(
      addtxn({
        amount: Number(amount),
        type: "debit",
        date: new Date().toLocaleDateString(),
      }),
    );
    setAmount("");
  };

  const clearAlltxn = () => {
    dispatch(clearAll());
  };

  const handleUpdateName = () => {
    dispatch(updateFullName(fullName));
    setFullName("");
  };

  const handleUpdateMobile = () => {
    dispatch(updateMobile(mobile));
    setMobile("");
  };

  const handleReset = () => {
    dispatch(reset());
  };
  return (
    <div className="container mt-4">
      <h2>Account Form</h2>
      <div className="row mb-3">
        <div className="col">
          <input
            type="number"
            value={amount}
            className="form-control"
            placeholder="Enter amount"
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="col">
          <button className="btn btn-primary me-2" onClick={handleDeposit}>
            Deposit
          </button>
          <button className="btn btn-danger" onClick={handleWithdraw}>
            withdraw
          </button>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col">
          <input
            type="text"
            value={fullName}
            className="form-control"
            placeholder="Enter full name"
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div className="col">
          <button className="btn btn-primary me-2" onClick={handleUpdateName}>
            Full Name
          </button>
        </div>
      </div>
      <div className="row mb-3">
        <div className="col">
          <input
            type="number"
            value={mobile}
            className="form-control"
            placeholder="Enter mobile"
            onChange={(e) => setMobile(e.target.value)}
          />
        </div>
        <div className="col">
          <button className="btn btn-primary me-2" onClick={handleUpdateMobile}>
            Set Mobile
          </button>
        </div>
      </div>
      <button className="btn btn-danger me-2" onClick={handleReset}>
        Reset
      </button>
      <button className="btn btn-dark" onClick={clearAlltxn}>
        Clear All Txn
      </button>
    </div>
  );
};

export default Form;
