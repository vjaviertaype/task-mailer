import ErrorMessage from '../ErrorMessage';
import type { InputTextWithErrorArgs } from '../InputTextWithError';

interface TextareaWithErrorArgs extends InputTextWithErrorArgs {}

function TextareaWithError({
  value,
  error,
  name,
  placeholder,
  handleChange,
}: TextareaWithErrorArgs) {
  return (
    <>
      <textarea
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none overflow-hidden focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transition"
        rows={5}
      />
      <ErrorMessage error={error} />
    </>
  );
}

export default TextareaWithError;
