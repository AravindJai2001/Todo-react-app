import { useContext, useReducer, createContext, useEffect } from "react";
import TodoReducer from "../Todoreducer";
import useLocalStorage from "../hooks/useLocalStorage";

const TodoContext = createContext();

const initialState = [];

export function TodoProvider ({children}) {

     const [storedTasks, setStoredTasks] = useLocalStorage("todos", initialState);

    const[tasks, dispatch] = useReducer(TodoReducer, storedTasks);

    useEffect(() => {
        setStoredTasks(tasks);
    }, [tasks, setStoredTasks]);

  return(
    <TodoContext.Provider value = {{tasks, dispatch}}>
        {children}
    </TodoContext.Provider>
  );
}

export function useTodo() {
  return useContext(TodoContext);
}

  