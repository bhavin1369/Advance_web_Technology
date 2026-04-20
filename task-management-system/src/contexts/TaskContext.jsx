import { createContext, useContext, useState, useEffect } from 'react'

// Q2: Full CRUD using localStorage
export const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
    const [tasks, setTasks] = useState(() => {
        try {
            const stored = localStorage.getItem('tasks');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const createTask = (task) => {
        const newTask = { ...task, id: Date.now() };
        setTasks((prev) => [...prev, newTask]);
        return newTask;
    };

    const updateTask = (id, updates) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
        );
    };

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
    };

    const getTask = (id) => tasks.find((t) => t.id === Number(id));

    return (
        <TaskContext.Provider value={{ tasks, createTask, updateTask, deleteTask, getTask }}>
            {children}
        </TaskContext.Provider>
    );
};