/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

 const ThemeContext = createContext(null);


export function ThemeProvider({children}){
    const [theme, setTheme] = useState("light");
    const toggleTheme = () =>{
        setTheme(prev => prev === "light" ? "dark" : "light");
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
    const context = useContext(ThemeContext);
    if(!context ){
        throw new Error("context NA");
    }
    return context
}