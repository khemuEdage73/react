import React from 'react'

const Child = React.memo( ({fruits}) => {

    console.log("This is Child");
  return (
    <div>
      <h4>Child</h4>
    </div>
  )
})

export default Child
