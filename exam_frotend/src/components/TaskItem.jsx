// src/components/TaskItem.jsx
import API from "../services/api";

function TaskItem({ task, refresh }) {
  const deleteTask = async () => {
    await API.delete(`/tasks/${task.id}`);
    refresh();
  };

  return (
    <div>
      <h3>{task.title}</h3>
      <p>{task.status}</p>
      <button onClick={deleteTask}>Delete</button>
    </div>
  );
}

export default TaskItem;
