interface ErrorMessageArgs {
  error?: string;
}

function ErrorMessage({ error }: ErrorMessageArgs) {
  return (
    <p
      className={`relative top-full left-0 text-red-500 text-sm mt-1 transition-opacity duration-200 ${
        error ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {error || 'Placeholder'}
    </p>
  );
}

export default ErrorMessage;
