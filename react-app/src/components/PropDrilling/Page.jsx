import React from 'react'
import Usercard from './Usercard'

const Page = ({username}) => {
  return (
    <div>
      <Usercard username={username}/>
    </div>
  )
}

export default Page
