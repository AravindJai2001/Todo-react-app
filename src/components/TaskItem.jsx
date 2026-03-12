import { useTodo } from "../context/TodoContext";

export default function TaskItem({ task }) {

  const { dispatch } = useTodo();

  return (
    <li className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => dispatch({type: "TOGGLE", payload: task.id})}
      />

      <span className={task.completed ? "completed" : ""}>{task.text}</span>

      <button className="delete-btn" onClick={() => dispatch({type: "DELETE_TASK", payload: task.id})}>
        ✖
      </button>
    </li>
  );
}
