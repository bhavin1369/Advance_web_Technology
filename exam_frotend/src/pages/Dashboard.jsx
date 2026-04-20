// src/pages/Dashboard.jsx
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import { useRef } from "react";

function Dashboard() {
  const ref = useRef();

  return (
    <div>
      <h2>Task Manager</h2>
      <TaskForm refresh={() => ref.current()} />
      <TaskList ref={ref} />
    </div>
  );
}

export default Dashboard;
