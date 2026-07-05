import React, {createContext, useContext, useState} from "react";

 export const ThemeContext = createContext(null)

export  function ThemeProvider({children}){
const [theme, setTheme] = useState('light')
const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
}
return(
    <div>
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    </div>
)
}

export  function useTheme(){
    const context = useContext(ThemeContext)
    if(!context){
        throw new Error('Usetheme NA');
    }
    return context;
}