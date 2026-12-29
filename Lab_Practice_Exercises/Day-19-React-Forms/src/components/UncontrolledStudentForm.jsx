import { useRef, useState } from 'react';

function UncontrolledStudentForm() {
  const nameRef = useRef(null);
  const rollRef = useRef(null);
  const emailRef = useRef(null);
  const deptRef = useRef(null);
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = nameRef.current.value.trim();
    const rollNumber = rollRef.current.value.trim().toUpperCase();
    const email = emailRef.current.value.trim();
    const department = deptRef.current.value;

    if (!name || !/^[A-Z]{2,4}\d{7}$/.test(rollNumber) || !email.includes('@')) {
      setError('Enter valid name, roll number (e.g., EC2024002), and email.');
      setOutput(null);
      return;
    }
    setError('');
    setOutput({ name, rollNumber, email, department });
  };

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Uncontrolled Form (useRef)</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field"><label>Name</label><input ref={nameRef} defaultValue="" placeholder="Diya Patel" /></div>
        <div className="field"><label>Roll Number</label><input ref={rollRef} defaultValue="" placeholder="EC2024002" /></div>
        <div className="field"><label>Email</label><input ref={emailRef} defaultValue="" placeholder="diya@university.edu" /></div>
        <div className="field">
          <label>Department</label>
          <select ref={deptRef} defaultValue="Electronics">
            <option>Computer Science</option>
            <option>Electronics</option>
            <option>Information Technology</option>
          </select>
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">Register (Uncontrolled)</button>
      </form>
      {output && (
        <div className="result">
          <strong>Submitted via Ref:</strong>
          <div>{output.name} ({output.rollNumber}) • {output.email} • {output.department}</div>
        </div>
      )}
    </section>
  );
}
export default UncontrolledStudentForm;
