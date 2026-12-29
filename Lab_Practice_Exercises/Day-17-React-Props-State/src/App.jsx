import Counter from './components/Counter.jsx';
import MarksCalculator from './components/MarksCalculator.jsx';
import StudentSearch from './components/StudentSearch.jsx';

function App() {
  return (
    <main className="container">
      <h1>Day 17 — React Props and State</h1>
      <StudentSearch />
      <Counter />
      <MarksCalculator />
    </main>
  );
}
export default App;
