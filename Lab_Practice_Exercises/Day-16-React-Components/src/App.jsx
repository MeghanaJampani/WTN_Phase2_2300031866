import { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import StudentList from './components/StudentList.jsx';
import StudentDetails from './components/StudentDetails.jsx';
import { STUDENTS } from './data/students.js';

function App() {
  const [selected, setSelected] = useState(STUDENTS[0]);

  return (
    <>
      <Header />
      <main className="container">
        <StudentList students={STUDENTS} selectedId={selected.id} onSelect={setSelected} />
        <StudentDetails student={selected} />
      </main>
      <Footer />
    </>
  );
}

export default App;
