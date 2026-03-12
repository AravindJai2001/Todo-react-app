import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";
import { useTodo } from "../context/TodoContext";

export default function AppContent({ children }) {
  const { theme } = useContext(ThemeContext);
  const { dispatch } = useTodo();

  const styles = {
    minHeight: "100vh",
    background: theme === "light" ? "#f7f7f7" : "#222",
    color: theme === "light" ? "#000" : "#fff",
    transition: "0.3s",
    paddingTop: "20px",
  };

  return (
    <div className={`app ${theme}`} style={styles}>
      <div className="top-bar">
        <button onClick={() => dispatch({ type: "CLEAR_TASK" })}>
          Clear All
        </button>
        <ThemeToggle />
      </div>
      {children}
    </div>
  );
}
