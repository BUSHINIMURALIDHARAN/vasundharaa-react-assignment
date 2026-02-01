import React, { useState } from 'react';

const TaskForm = ({ addTask }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('Medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text, priority); 
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />
      <div className="flex gap-2">
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
          className="p-2 border rounded-lg bg-gray-50 text-sm"
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <button type="submit" className="flex-1 bg-blue-600 text-white p-2 rounded-lg font-bold">
          Add Task
        </button>
      </div>
    </form>
  );
};

export default TaskForm;