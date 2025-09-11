import ErrorMessage from '../ErrorMessage';

export interface InputTextWithErrorArgs {
  value?: string;
  error?: string;
  placeholder?: string;
  name?: string;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

function InputTextWithError({
  value,
  error,
  name,
  placeholder,
  handleChange,
}: InputTextWithErrorArgs) {
  return (
    <>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transition"
      />
      <ErrorMessage error={error} />
    </>
  );
}

export default InputTextWithError;
