import { useState } from 'react';

function useForm<T>(initialState: T, validate: (values: T) => Partial<T>) {
  const [values, setValues] = useState<T>(initialState);
  const [errors, setErrors] = useState<Partial<T>>({});
  const [submitted, setSubmitted] = useState(false);

  const resetForm = () => {
    setValues(initialState);
    setErrors({});
    setSubmitted(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const newState = { ...values, [e.target.name]: e.target.value };
    setValues(newState);

    if (submitted) {
      setErrors(validate(newState));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    resetForm();
  };

  return {
    resetForm,
    values,
    errors,
    submitted,
    handleChange,
    handleSubmit,
  };
}

export default useForm;
