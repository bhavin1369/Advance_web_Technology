const express = require('express');
const fs = require('fs').promises;
const app = express();

app.get('/tasks', async (req, res) => {
  try {
    const query = req.query;

    if (query.status) {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
      tasks = tasks.filter((task) => task.status === query.status);
    } else {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
    }
    if (query.priority) {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
      tasks = tasks.filter((task) => task.priority === query.priority);
    }
    if (query.duedate) {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
      tasks = tasks.filter((task) => task.duedate === query.duedate);
    }
    if (query.sortby && query.order) {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
      if (query.order === 'desc') {
        tasks.sort((a, b) => b[query.sortby] - a[query.sortby]);
      } else {
        tasks.sort((a, b) => a[query.sortby] - b[query.sortby]);
      }
    }
    if (query.search) {
      const tasksData = await fs.readFile('tasks.json', 'utf8');
      const tasks = JSON.parse(tasksData);
      tasks = tasks.filter((task) => task.name.includes(query.search));
    }
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to load tasks' });
  }
});

app.listen(3000, () => {
  console.log('Server listening on port 3000');
});
