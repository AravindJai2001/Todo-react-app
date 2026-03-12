import { useTodo } from "../context/TodoContext.js";
import TaskItem from "./TaskItem.jsx";

export default function TaskList() {
  const { tasks } = useTodo();

  return (
    <ul className="task-list">
      {tasks.length === 0 ? (
        <div className="empty-state">
          <li>Task List is Empty</li>
        </div>
      ) : (
        tasks.map((task) => <TaskItem key={task.id} task={task} />)
      )}
    </ul>
  );
}
