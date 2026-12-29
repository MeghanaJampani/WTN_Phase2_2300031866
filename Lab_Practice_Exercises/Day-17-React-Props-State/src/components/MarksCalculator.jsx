import { useState } from 'react';

function MarksCalculator() {
  const [marks, setMarks] = useState({ java: 85, spring: 90, react: 78 });
  const total = Number(marks.java || 0) + Number(marks.spring || 0) + Number(marks.react || 0);
  const average = total / 3;
  const passed = marks.java >= 40 && marks.spring >= 40 && marks.react >= 40 && average >= 40;

  const handleChange = (subject) => (e) => {
    setMarks((prev) => ({ ...prev, [subject]: Number(e.target.value) }));
  };

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Exercise 3: Marks Calculator</h2>
      <div className="row">
        <label>Java: <input type="number" min="0" max="100" value={marks.java} onChange={handleChange('java')} /></label>
        <label>Spring: <input type="number" min="0" max="100" value={marks.spring} onChange={handleChange('spring')} /></label>
        <label>React: <input type="number" min="0" max="100" value={marks.react} onChange={handleChange('react')} /></label>
      </div>
      <p style={{ marginBottom: 0 }}>
        Total: <strong>{total} / 300</strong> | Average: <strong>{average.toFixed(2)}%</strong> | Result:{' '}
        <span className={passed ? 'pass' : 'fail'}>{passed ? 'PASS' : 'FAIL'}</span>
      </p>
    </section>
  );
}
export default MarksCalculator;
