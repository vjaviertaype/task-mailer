import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import TaskInput from './components/TaskInput';
import TaskItem from './components/TaskItem';

type Tarea = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Tareas() {
  const [tarea, setTarea] = useState<string>('');
  const [lista, setLista] = useState<Array<Tarea>>([]);

  const handleClear = () => setLista([]);

  const handleDelete = (id: number) =>
    setLista(lista.filter((item) => item.id !== id));

  const handleAdd = () => {
    if (!tarea.trim()) return;
    setLista([...lista, { id: Date.now(), text: tarea, completed: false }]);
    setTarea('');
  };

  const handleToggleComplete = (id: number) =>
    setLista(
      lista.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg transition-colors">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 text-center">
        📝 Mis Tareas
      </h2>

      <TaskInput
        tarea={tarea}
        setTarea={setTarea}
        handleAdd={handleAdd}
        handleClear={handleClear}
      />

      <ul className="space-y-3 transition">
        <AnimatePresence>
          {lista.map((item) => (
            <TaskItem
              key={item.id}
              item={item}
              handleToggleComplete={handleToggleComplete}
              handleDelete={handleDelete}
            />
          ))}
        </AnimatePresence>
      </ul>

      {lista.length > 0 && (
        <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">
          Haz clic en una tarea para marcarla como completada
        </p>
      )}
    </div>
  );
}
