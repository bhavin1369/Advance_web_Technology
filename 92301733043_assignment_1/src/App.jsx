import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import { 
  collection, 
  addDoc, 
  onSnapshot, 
  query, 
  orderBy, 
  deleteDoc, 
  doc, 
  updateDoc 
} from 'firebase/firestore';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  // Read: Fetch tasks from Firestore in real-time
  useEffect(() => {
    // Corrected path to match your nested structure
    const q = query(collection(db, 'insitutes', 'collages', 'users'), orderBy('name', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Create: Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      await addDoc(collection(db, 'insitutes', 'collages', 'users'), {
        name: input,
        completed: false, // Adding this for the UI functionality
        timestamp: new Date()
      });
      setInput('');
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error: " + error.message);
    }
  };

  // Update: Toggle completion
  const toggleComplete = async (task) => {
    // Corrected doc path
    await updateDoc(doc(db, 'insitutes', 'collages', 'users', task.id), {
      completed: !task.completed
    });
  };

  // Delete: Remove task
  const deleteTask = async (id) => {
    // Corrected doc path
    await deleteDoc(doc(db, 'insitutes', 'collages', 'users', id));
  };

  return (
    <div className="app-container">
      <h1>Task Manager</h1>
      
      <form onSubmit={addTask} className="input-group">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a name..."
          type="text"
        />
        <button type="submit" className="add-btn">Add</button>
      </form>

      <div className="task-list">
        {tasks.length === 0 ? (
          <p className="empty-state">No users found in the database.</p>
        ) : (
          tasks.map(task => (
            <div key={task.id} className="task-item">
              <div className="task-content">
                <input 
                  type="checkbox" 
                  checked={task.completed} 
                  onChange={() => toggleComplete(task)}
                />
                <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                  {task.name}
                </span>
              </div>
              
              <div className="task-actions">
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="action-btn delete-btn"
                  title="Delete"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                  </svg>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
