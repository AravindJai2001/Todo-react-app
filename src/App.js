import "./App.css";
import AppContent from "./components/AppContent";
import { ThemeProvider } from "./context/ThemeContext";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import { TodoProvider } from "./context/TodoContext";

function App() {
  return (
    <ThemeProvider>
      <TodoProvider>
        <AppContent>
          <div className="container">
            <div className="topic">
              <img src="./todo.png" alt="Todo App" />
              <h1 className="title">Todo App</h1>
            </div>
            <AddTask />
            <TaskList />
          </div>
        </AppContent>
      </TodoProvider>
    </ThemeProvider>
  );
}

export default App;
