import React, { useState } from 'react';

interface Mail {
  correo: string;
  asunto: string;
  mensaje: string;
}

// Objeto inicial reutilizable
const initialMail: Mail = {
  correo: '',
  asunto: '',
  mensaje: '',
};

function FormMail() {
  const [mail, setMail] = useState<Mail>(initialMail);
  const [errors, setErrors] = useState<Partial<Mail>>({});
  const [submitted, setSubmitted] = useState(false);

  function validateMail(mail: Mail): Partial<Mail> {
    const errors: Partial<Mail> = {};
    if (!mail.correo.includes('@')) errors.correo = 'Correo inválido';
    if (!mail.asunto.trim()) errors.asunto = 'El asunto es obligatorio';
    if (mail.mensaje.trim().length < 5)
      errors.mensaje = 'El mensaje es muy corto';
    return errors;
  }

  const handlerChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const newState = { ...mail, [e.target.name]: e.target.value };

    setMail(newState);

    if (submitted) {
      setErrors(validateMail(newState));
    }
  };

  const handlerSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    const validationErrors = validateMail(mail);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log('Formulario enviado:', mail);
    setMail(initialMail);
    setErrors({});
    setSubmitted(false); // opcional: reiniciar si querés enviar otra vez
  };

  return (
    <form
      onSubmit={handlerSubmit}
      className="m-4 p-6 bg-amber-100 dark:bg-gray-900 rounded-2xl shadow-lg border border-amber-300 dark:border-gray-700"
    >
      <fieldset>
        <legend className="text-amber-900 dark:text-amber-400 font-bold text-lg underline underline-offset-2 pl-1">
          Enviar un correo
        </legend>

        <div className="flex flex-col gap-4 mt-4">
          <input
            type="text"
            name="correo"
            placeholder="Correo electrónico"
            value={mail.correo}
            onChange={handlerChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transition"
          />
          <p
            className={`relative top-full left-0 text-red-500 text-sm mt-1 transition-opacity duration-200 ${
              errors.correo ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {errors.correo || 'Placeholder'}
          </p>

          <input
            type="text"
            name="asunto"
            placeholder="Asunto"
            value={mail.asunto}
            onChange={handlerChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transition"
          />
          <p
            className={`relative top-full left-0 text-red-500 text-sm mt-1 transition-opacity duration-200 ${
              errors.asunto ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {errors.asunto || 'Placeholder'}
          </p>

          <textarea
            name="mensaje"
            placeholder="Mensaje..."
            value={mail.mensaje}
            onChange={handlerChange}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-400 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 resize-none overflow-hidden focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-opacity-50 transition"
            rows={5}
          />
          <p
            className={`relative top-full left-0 text-red-500 text-sm mt-1 transition-opacity duration-200 ${
              errors.mensaje ? 'opacity-100' : 'opacity-0'
            }`}
          >
            {errors.mensaje || 'Placeholder'}
          </p>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="submit"
            className="px-6 py-2 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 active:scale-95 transition-all shadow-md"
          >
            Enviar
          </button>
          <button
            type="button"
            onClick={() => {
              setMail(initialMail);
              setErrors({});
            }}
            className="px-6 py-2 bg-gray-300 text-gray-800 rounded-xl font-semibold hover:bg-gray-400 active:scale-95 transition-all shadow-md"
          >
            Limpiar
          </button>
        </div>
      </fieldset>
    </form>
  );
}

export default FormMail;
