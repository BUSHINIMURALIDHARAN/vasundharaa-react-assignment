import React from 'react';

const TodoItem = ({ task, toggleTask, deleteTask }) => {
  const priorityColors = {
    High: 'bg-red-100 text-red-600',
    Medium: 'bg-yellow-100 text-yellow-600',
    Low: 'bg-green-100 text-green-600'
  };

  return (
    <div className={`flex items-center justify-between p-3 border rounded-lg mb-2 ${task.completed ? 'bg-gray-50 opacity-60' : 'bg-white'}`}>
      <div className="flex items-center gap-3">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => toggleTask(task.id)}
          className="w-4 h-4 cursor-pointer"
        />
        <span className={`${task.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}>
          {task.text}
        </span>
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>
      </div>
      <button onClick={() => deleteTask(task.id)} className="text-red-400 hover:text-red-600">
        Delete
      </button>
    </div>
  );
};

export default TodoItem;