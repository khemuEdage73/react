import { useTheme } from "../context_theme/ThemeContext"

const GlobalContexts = () => {
    const {theme, toggleTheme} = useTheme();
  return (
    <div>
      <p>Theme: {theme}</p>

      <button className={`btn btn-${theme} btn-sm`} onClick={toggleTheme}>Toggle Theme</button>
    </div>
  )
}

export default GlobalContexts
