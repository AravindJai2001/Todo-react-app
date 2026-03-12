import { useState } from "react";
import { useTodo } from "../context/TodoContext";

export default function AddTask() {
  const [task, setTask] = useState("");

  const { dispatch } = useTodo();

  const handleAdd = () => {
    dispatch({
      type: "ADD_TASK",
      payload: task,
    });
    setTask("");
  };

  return (
    <div className="input-row">
      <input
        type="text"
        placeholder="Enter your task..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button
        disabled={task.trim().length === 0}
        style={{
          opacity: !task.trim() ? 0.5 : 1,
          cursor: !task.trim() ? "not-allowed" : "pointer",
        }}
        onClick={handleAdd}
      >
        ADD TASK
      </button>
    </div>
  );
}
