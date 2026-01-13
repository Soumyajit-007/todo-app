import React, { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [task, setTask] = useState<string>("");

  const handleAdd = () => {
    if (task.trim() === "") return;
    onAdd(task);
    setTask(""); // Clear input after adding
  };

  // Allow adding by pressing Enter key
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className='flex gap-2 mb-4'>
      <input
        type='text'
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder='Enter a Task...'
        className='flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
      />
      <button
        onClick={handleAdd}
        className='bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600'
      >
        Add
      </button>
    </div>
  );
};

export default TodoInput;