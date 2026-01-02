import { useContext } from "react"
import { ThemeContext } from "../contexts/ThemeContext"

function UseTheme() {
  return useContext(ThemeContext);
}

export default UseTheme;