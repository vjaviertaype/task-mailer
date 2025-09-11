import useForm from '../../hooks/useForm';
import InputTextWithError from './components/InputTextWithError';
import TextareaWithError from './components/TextareaWithError';

interface Mail {
  correo: string;
  asunto: string;
  mensaje: string;
}

const initialMail: Mail = {
  correo: '',
  asunto: '',
  mensaje: '',
};

function validateMail({ asunto, correo, mensaje }: Mail) {
  const errors: Partial<Mail> = {};
  if (!correo.includes('@')) errors.correo = 'Correo inválido';
  if (!asunto.trim()) errors.asunto = 'El asunto es obligatorio';
  if (mensaje.trim().length < 5) errors.mensaje = 'El mensaje es muy corto';

  return errors;
}

function FormMail() {
  const {
    resetForm,
    values: mail,
    errors,
    handleChange,
    handleSubmit,
  } = useForm<Mail>(initialMail, validateMail);

  return (
    <form
      onSubmit={handleSubmit}
      className="min-w-xl m-auto p-6 bg-amber-100 dark:bg-gray-900 rounded-2xl shadow-lg border border-amber-300 dark:border-gray-700"
    >
      <fieldset>
        <legend className="text-amber-900 dark:text-amber-400 font-bold text-lg underline underline-offset-2 pl-1">
          Enviar un correo
        </legend>

        <div className="flex flex-col gap-4 mt-4">
          <InputTextWithError
            name="correo"
            placeholder="Correo Electronico"
            error={errors.correo}
            handleChange={handleChange}
            value={mail.correo}
          />

          <InputTextWithError
            name="asunto"
            placeholder="Asunto"
            error={errors.asunto}
            handleChange={handleChange}
            value={mail.asunto}
          />
        </div>

        <TextareaWithError
          name="mensaje"
          placeholder="Mensaje..."
          error={errors.mensaje}
          handleChange={handleChange}
          value={mail.mensaje}
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="submit"
            className="px-6 py-2 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 active:scale-95 transition-all shadow-md"
          >
            Enviar
          </button>
          <button
            type="button"
            onClick={resetForm}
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
