import React from 'react'
import {useTheme} from './ThemeContext'

const GlobalContext = () => {
    const {theme, toggleTheme} = useTheme();
  return (
    <div>
      <p>Theme: {theme}</p>
      <button className={`btn btn-${theme}`} onClick={toggleTheme}>Toggle button</button>
    </div>
  )
}

export default GlobalContext
