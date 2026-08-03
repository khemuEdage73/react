import React, {useRef} from 'react'

const FocusInput = () => {
    const inputRef = useRef(null)
  return (
    <div>
      <input type="text" ref={inputRef} />
    </div>
  )
}

export default FocusInput
