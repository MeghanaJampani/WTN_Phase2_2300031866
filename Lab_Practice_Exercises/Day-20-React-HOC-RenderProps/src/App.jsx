import withLogger from './hoc/withLogger.jsx';
import StudentList from './components/StudentList.jsx';
import CourseList from './components/CourseList.jsx';
import FilterableData from './components/FilterableData.jsx';

const STUDENTS = [
  { id: 1, name: 'Aarav Sharma', department: 'CSE', gpa: 8.9 },
  { id: 2, name: 'Diya Patel', department: 'ECE', gpa: 9.1 },
  { id: 3, name: 'Ananya Iyer', department: 'IT', gpa: 9.3 },
];

const COURSES = [
  { code: 'CS301', title: 'Spring Boot Microservices', credits: 4 },
  { code: 'CS302', title: 'Apache Kafka Streaming', credits: 3 },
  { code: 'IT305', title: 'React & Vite UI', credits: 3 },
];

const LoggedStudentList = withLogger(StudentList, 'StudentList');
const LoggedCourseList = withLogger(CourseList, 'CourseList');

function App() {
  return (
    <main className="container">
      <h1>Day 20 — React HOC & Render Props</h1>

      <div className="grid-2">
        <LoggedStudentList students={STUDENTS} />
        <LoggedCourseList courses={COURSES} />
      </div>

      <section className="panel">
        <h2 style={{ marginTop: 0 }}>Exercise 3: Render Props Example</h2>
        <FilterableData
          items={STUDENTS}
          filterKey="name"
          render={(filtered, query) => (
            <div>
              <p style={{ marginTop: 0 }}>Showing {filtered.length} student(s){query ? ` for "${query}"` : ''}:</p>
              <ul>
                {filtered.map((s) => (
                  <li key={s.id}><strong>{s.name}</strong> ({s.department})</li>
                ))}
              </ul>
            </div>
          )}
        />
      </section>

      <section className="panel">
        <h2 style={{ marginTop: 0 }}>Exercise 4: Comparison</h2>
        <table>
          <thead>
            <tr><th>Aspect</th><th>Normal Component</th><th>HOC</th><th>Render Props</th></tr>
          </thead>
          <tbody>
            <tr><td>Purpose</td><td>Render UI directly</td><td>Reuse cross-cutting logic by wrapping</td><td>Share dynamic state/logic via function prop</td></tr>
            <tr><td>Composition</td><td>Direct JSX nesting</td><td>Function returning enhanced component</td><td>Inline callback receiving state/data</td></tr>
            <tr><td>Props Collisions</td><td>None</td><td>Possible if wrapper injects same prop name</td><td>Avoided (explicit callback args)</td></tr>
            <tr><td>Best Modern Alternative</td><td>Standard components</td><td>Custom Hooks</td><td>Custom Hooks</td></tr>
          </tbody>
        </table>
      </section>
    </main>
  );
}
export default App;
