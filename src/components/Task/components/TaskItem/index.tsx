import { motion } from 'motion/react';

type Tarea = {
  id: number;
  text: string;
  completed: boolean;
};

type Props = {
  item: Tarea;
  handleToggleComplete: (id: number) => void;
  handleDelete: (id: number) => void;
};

export default function TareaItem({
  item,
  handleToggleComplete,
  handleDelete,
}: Props) {
  return (
    <motion.li
      key={item.id}
      initial={{ opacity: 0, y: -10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-3 rounded-lg shadow-sm"
    >
      <span
        onClick={() => handleToggleComplete(item.id)}
        className={`flex-1 cursor-pointer select-none transition ${
          item.completed
            ? 'line-through text-green-500 dark:text-green-400'
            : 'text-gray-800 dark:text-gray-100'
        }`}
      >
        {item.text}
      </span>
      <div className="flex gap-2">
        <button
          onClick={() => handleToggleComplete(item.id)}
          className={`px-3 py-1 rounded-lg text-sm transition ${
            item.completed
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-yellow-400 text-white hover:bg-yellow-500'
          }`}
        >
          {item.completed ? 'Undo' : 'Done'}
        </button>
        <button
          onClick={() => handleDelete(item.id)}
          className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </motion.li>
  );
}
