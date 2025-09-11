import React from 'react';

type TaskFormArgs = {
  task: string;
  setTask: (t: string) => void;
  handleAdd: () => void;
  handleClear: () => void;
};

function TaskForm({ task, setTask, handleAdd, handleClear }: TaskFormArgs) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleAdd();
  };

  return (
    <div className="flex gap-2 mb-6">
      <input
        type="text"
        placeholder="Agregar una tarea..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500
        focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-50 transition"
      />
      <button
        onClick={handleAdd}
        className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
      >
        Add
      </button>
      <button
        onClick={handleClear}
        className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
      >
        Clear
      </button>
    </div>
  );
}

export default TaskForm;
