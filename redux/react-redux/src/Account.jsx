import { useSelector } from "react-redux";

const Account = () => {
  let data = useSelector((state) => {
    return state.account;
  });

  let transactions  = useSelector((state) => {
    return state.transactions.transaction;
  });
  console.log(data);
  return (
    <div>
      <h2>Account Details</h2>
      <table border="black">
        <thead>
          <tr>
            <th>Field</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>FullName:</td>
            <td>{data.fullName}</td>
          </tr>
          <tr>
            <td>Mobile:</td>
            <td>{data.mobile}</td>
          </tr>
          <tr>
            <td>Balance:</td>
            <td>{data.balance}</td>
          </tr>
        </tbody>
      </table>

      <h2> All Transactions</h2>
      <table border={1}>
        <thead>
          <tr>
            <th>Amount</th>
            <th>type</th>
            <th>date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td>No transactions yet</td>
            </tr>
          ) : (
            transactions.map((data, idx) => (
              <tr key={idx}>
                <td>{data.amt}</td>
                <td>{data.type}</td>
                <td>{data.date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Account;
