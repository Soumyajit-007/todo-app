import React from 'react';
import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <li className='flex items-center justify-between bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors'>
      <div className='flex items-center gap-3 flex-1 overflow-hidden'>
        {/* 1. The Checkbox Input */}
        <input 
          type="checkbox" 
          checked={todo.completed} 
          onChange={() => onToggle(todo.id)}
          className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 cursor-pointer"
        />
        
        {/* 2. The Task Text (Clicking this also toggles it for better UX) */}
        <span
          onClick={() => onToggle(todo.id)}
          className={`cursor-pointer flex-1 truncate select-none ${
            todo.completed ? "line-through text-gray-400" : "text-gray-700"
          }`}
        >
          {todo.text}
        </span>
      </div>

      <button
        onClick={() => onDelete(todo.id)}
        className='text-red-500 hover:text-red-700 ml-2 px-2 py-1 rounded hover:bg-red-50'
        title="Delete Task"
      >
        ✕
      </button>
    </li>
  );
};

export default TodoItem;