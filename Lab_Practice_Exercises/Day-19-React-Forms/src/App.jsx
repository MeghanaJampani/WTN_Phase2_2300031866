import ControlledStudentForm from './components/ControlledStudentForm.jsx';
import UncontrolledStudentForm from './components/UncontrolledStudentForm.jsx';

function App() {
  return (
    <main className="container">
      <h1>Day 19 — React Forms (Controlled vs Uncontrolled)</h1>
      <div className="grid-2">
        <ControlledStudentForm />
        <UncontrolledStudentForm />
      </div>
    </main>
  );
}
export default App;
