import { useSelector } from "react-redux";

const Account = () => {
    const {fullName, mobile, balance} = useSelector((state) => state.user)
    const {transactions} = useSelector((state) => state.txn)
  return (
    <div className="container mt-4">
      <h2 className="text-primary ">Account Details</h2>
      <table className="table table-bordered" style={{ width: "50%" }}>
        <thead>
          <tr>
            <td>Field</td>
            <td>Value</td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>FullName</td><td>{fullName}</td>
          </tr>
          <tr>
            <td>Mobile</td><td>{mobile}</td>
          </tr>
          <tr>
            <td>balance</td><td>{balance}</td>
          </tr>
        </tbody>
      </table>
      <h2 className="mt-4">Transactions</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Amount</th>
            <th>type</th>
            <th>date</th>
          </tr>
        </thead>
        <tbody>
        
            {transactions.length === 0 ? (
              <tr><td>No transactions yet</td></tr>
            ) : (
              transactions.map((tx, i)=>(
                <tr key={i}>
                  <td>{tx.amount}</td>
                  <td>{tx.type}</td>
                  <td>{tx.date}</td>
                </tr>
              ))
            )}
          
        </tbody>
      </table>
    </div>
  );
};

export default Account;
