// src/components/TaskList.jsx
import { useEffect, useState } from "react";
import API from "../services/api";
import TaskItem from "./TaskItem";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} refresh={fetchTasks} />
      ))}
    </div>
  );
}

export default TaskList;
