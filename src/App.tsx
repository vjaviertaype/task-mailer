import FormMail from './components/FormMail';
import Task from './components/Task';

function App() {
  return (
    <div className="max-w-full max-h-full flex flex-col gap-8">
      <Task />
      <FormMail />
    </div>
  );
}

export default App;
