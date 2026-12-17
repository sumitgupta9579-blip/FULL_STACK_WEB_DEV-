import { useState } from "react";
import { ThemeContext } from "./theme-context.js";

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  return <ThemeContext value={{theme , setTheme}}>{children}</ThemeContext>;
}