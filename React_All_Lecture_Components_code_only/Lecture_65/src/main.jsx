import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  // <UserContext value={username}>
  //   <App />
  // </UserContext>

  <ThemeProvider >
    <App />
  </ThemeProvider>,

  // <ThemeContext value={{theme , setTheme}}>
  //   <App/>
  // </ThemeContext>
);