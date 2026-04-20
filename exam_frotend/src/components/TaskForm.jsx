// src/components/TaskForm.jsx
import { useState } from "react";
import API from "../services/api";

function TaskForm({ refresh }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await API.post("/tasks", {
      title,
      status: "pending",
    });

    setTitle("");
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
      />
      <button>Add Task</button>
    </form>
  );
}

export default TaskForm;
