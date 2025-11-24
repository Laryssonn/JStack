import React, {useState, createContext} from "react";

export const ThemeContext = createContext();

export function ThemeProvider(porps){
  const [theme, setTheme] = useState('Dark');
  
  function handleToggleTheme(){
    setTheme(prevState => prevState === 'Light'? 'Dark': 'Light');
  } 

  return(
    <ThemeContext.Provider
      value={{
        theme,
        onToggleTheme: handleToggleTheme
      }}
    >
      {porps.children}
    </ThemeContext.Provider>
  );
}