import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const databasePath = path.join(__dirname, 'studentdb.db');
const db = new sqlite3.Database(databasePath, (error) => {
  if (error) {
    console.error('Failed to connect to SQLite database:', error.message);
    return;
  }
  console.log('Connected to SQLite database');
});

const runQuery = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.run(query, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }
      resolve({ id: this.lastID, changes: this.changes });
    });
  });

const allQuery = (query, params = []) =>
  new Promise((resolve, reject) => {
    db.all(query, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(rows);
    });
  });

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS student (
      firstname TEXT NOT NULL,
      surname TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE
    )
  `);
});

app.get('/api/health', (_, response) => {
  response.json({ message: 'Server is running' });
});

app.get('/api/students', async (_, response) => {
  try {
    const students = await allQuery(
      'SELECT rowid AS id, firstname, surname, email FROM student ORDER BY rowid DESC',
    );
    response.json(students);
  } catch (error) {
    response.status(500).json({ error: error.message });
  }
});

app.post('/api/students', async (request, response) => {
  const { firstname, surname, email } = request.body;

  if (!firstname || !surname || !email) {
    response.status(400).json({ error: 'Firstname, surname, and email are required.' });
    return;
  }

  try {
    const result = await runQuery(
      'INSERT INTO student (firstname, surname, email) VALUES (?, ?, ?)',
      [firstname, surname, email],
    );

    const rows = await allQuery(
      'SELECT rowid AS id, firstname, surname, email FROM student WHERE rowid = ?',
      [result.id],
    );

    response.status(201).json(rows[0]);
  } catch (error) {
    const statusCode = error.message.includes('UNIQUE') ? 409 : 500;
    response.status(statusCode).json({ error: error.message });
  }
});

app.put('/api/students/:id', async (request, response) => {
  const { id } = request.params;
  const { firstname, surname, email } = request.body;

  if (!firstname || !surname || !email) {
    response.status(400).json({ error: 'Firstname, surname, and email are required.' });
    return;
  }

  try {
    const result = await runQuery(
      'UPDATE student SET firstname = ?, surname = ?, email = ? WHERE rowid = ?',
      [firstname, surname, email, id],
    );

    if (result.changes === 0) {
      response.status(404).json({ error: 'Student not found.' });
      return;
    }

    const rows = await allQuery(
      'SELECT rowid AS id, firstname, surname, email FROM student WHERE rowid = ?',
      [id],
    );
    response.json(rows[0]);
  } catch (error) {
    const statusCode = error.message.includes('UNIQUE') ? 409 : 500;
    response.status(statusCode).json({ error: error.message });
  }
});

app.delete('/api/students/:id', async (request, response) => {
  const { id } = request.params;

  try {
    const result = await runQuery('DELETE FROM student WHERE rowid = ?', [id]);

    if (result.changes === 0) {
      response.status(404).json({ error: 'Student not found.' });
      return;
    }

    response.json({ message: 'Student deleted successfully.' });
  } catch (error) {
    response.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
