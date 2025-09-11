import { useState } from 'react';
import TaskInput from './components/TaskForm';
import TaskItem from './components/TaskItem';
import type { Task } from './types/Task.type';

export default function Tareas() {
  const [task, setTask] = useState<string>('');
  const [list, setList] = useState<Task[]>([]);

  const handleClear = () => setList([]);

  const handleDelete = (id: number) =>
    setList(list.filter((item) => item.id !== id));

  const handleAdd = () => {
    if (!task.trim()) return;
    setList([...list, { id: Date.now(), text: task, completed: false }]);
    setTask('');
  };

  const handleToggleComplete = (id: number) =>
    setList(
      list.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg transition-colors">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
        📝 Mis Tareas
      </h2>

      <TaskInput
        task={task}
        setTask={setTask}
        handleAdd={handleAdd}
        handleClear={handleClear}
      />

      <ul className="space-y-3 transition">
        {list.map((item) => (
          <TaskItem
            key={item.id}
            item={item}
            handleToggleComplete={handleToggleComplete}
            handleDelete={handleDelete}
          />
        ))}
      </ul>

      {list.length > 0 && (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">
          Haz clic en una tarea para marcarla como completada
        </p>
      )}
    </div>
  );
}
