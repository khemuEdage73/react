import React from 'react'
import { useSelector } from 'react-redux'

const Account = () => {
   let data = useSelector((state) =>{
        return state
     })

     console.log('Account state:',data);
  return (
    <div>
        <h3>Account Details</h3>
      <table border='1'>
        <thead>
            <tr>
                <td>Field</td>
                <td>Value</td>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Fullname</td>
                <td>{data.fullName}</td>
            </tr>
            <tr>
                <td>Mobile</td>
                <td>{data.mobile}</td>
            </tr>
            <tr>
                <td>balance</td>
                <td>{data.balance}</td>
            </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Account
