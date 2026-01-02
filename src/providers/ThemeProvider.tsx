import { useState, type ReactNode } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    console.log("fef")
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));

    document.documentElement.classList.toggle(
      "dark",
      theme !== "dark"
    );
  
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
