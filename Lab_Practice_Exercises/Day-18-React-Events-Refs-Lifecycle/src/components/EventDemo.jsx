import { useState } from 'react';

function EventDemo() {
  const [name, setName] = useState('');
  const [clicks, setClicks] = useState(0);
  const [submitted, setSubmitted] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(name.trim() || '(empty)');
  };

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Exercise 1: Events (onClick, onChange, onSubmit)</h2>
      <form onSubmit={handleSubmit} className="row">
        <input placeholder="Type student name..." value={name} onChange={(e) => setName(e.target.value)} />
        <button type="submit">Submit</button>
        <button type="button" onClick={() => setClicks((c) => c + 1)}>Clicked: {clicks}</button>
      </form>
      <p style={{ marginBottom: 0 }}>Live input: <strong>{name || '—'}</strong> | Last submitted: <strong>{submitted || '—'}</strong></p>
    </section>
  );
}
export default EventDemo;
