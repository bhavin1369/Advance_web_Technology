const express = require("express");
const fs = require("fs");
const taskRouter = express.Router();
taskRouter.get("/list", (req, res) => {
  const tasksData = fs.readFileSync("tasks.json");
  const tasks = JSON.parse(tasksData);
  res.json(tasks);
});
taskRouter.get("/:id", (req, res) => {
  const tasksData = fs.readFileSync("tasks.json");
  const tasks = JSON.parse(tasksData);
  const taskID = req.params.id;
  const matchedTaskIndex = tasks.findIndex((task) => task.id === taskID);
  res.json(tasks[matchedTaskIndex]);
});
taskRouter.post("/:id", (req, res) => {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Task name is required" });
  }
  const task = { id: Math.random().toString(), name };
  let taskdata = fs.readFileSync("tasks.json");
  const tasks = JSON.parse(taskdata);
  tasks.push(task);
  fs.writeFileSync("tasks.json", JSON.stringify(tasks));
  res.json({ message: "Task created Successfully" });
});
taskRouter.put("/:id", (req, res) => {
  const taskId = req.params.id;
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({ message: "Name is Required" });
  }

  let tasksData = fs.readFileSync("tasks.json");
  const tasks = JSON.parse(tasksData);
  const matchedTaskIndex = tasks.findIndex((task) => task.id === taskId);
  if (matchedTaskIndex === -1) {
    return res.status(400).json({ message: "Task Not Found" });
  }
  tasks[matchedTaskIndex].name = name;
  fs.writeFileSync("tasks.json", JSON.stringify(tasks));
  res.json({ message: "Task Updated Successfully" });
});
taskRouter.delete("/:id", (req, res) => {
  const taskId = req.params.id;
  let taskData = fs.readFileSync("tasks.json");
  const tasks = JSON.parse(taskData);
  const matchedTaskIndex = tasks.findIndex((task) => task.id === taskId);
  if (matchedTaskIndex === -1) {
    return res.status(400).json({ message: "Task Not Found" });
  }
  tasks.splice(matchedTaskIndex, 1);
  fs.writeFileSync("tasks.json", JSON.stringify(tasks));
  res.json({ message: "Task Deleted" });
});
module.exports = taskRouter;
