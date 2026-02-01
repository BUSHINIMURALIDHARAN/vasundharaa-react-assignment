import React, { useState, useEffect } from 'react';
import TaskForm from './TaskForm';
import TodoItem from './TodoItem';

const TodoApp = () => {
 
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, priority) => {
    const newTask = { id: Date.now(), text, priority, completed: false };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

 
  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md border border-gray-100">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Todo List ✅</h2>
      
      <TaskForm addTask={addTask} />

      {/* Filter Buttons */}
      <div className="flex justify-center gap-2 mb-6">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 text-xs rounded-full capitalize ${filter === f ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-500'}`}
          >
            {f}
          </button>
        ))}
      </div>

      <div>
        {filteredTasks.map(task => (
          <TodoItem key={task.id} task={task} toggleTask={toggleTask} deleteTask={deleteTask} />
        ))}
      </div>
    </div>
  );
};

export default TodoApp;