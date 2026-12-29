import { useRef, useState } from 'react';

function RefDemo() {
  const inputRef = useRef(null);
  const boxRef = useRef(null);
  const [readValue, setReadValue] = useState('');

  const focusInput = () => inputRef.current?.focus();
  const readInput = () => setReadValue(inputRef.current?.value || '(empty)');
  const highlightBox = () => {
    if (boxRef.current) {
      boxRef.current.style.backgroundColor = '#dbeafe';
      boxRef.current.style.borderColor = '#1d4ed8';
    }
  };

  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Exercise 2: useRef (Focus, Read Value, DOM Access)</h2>
      <div className="row">
        <input ref={inputRef} placeholder="Enter roll number..." />
        <button onClick={focusInput}>Focus Input</button>
        <button onClick={readInput}>Read Value</button>
        <button onClick={highlightBox}>Highlight DOM Box</button>
      </div>
      <div ref={boxRef} style={{ marginTop: 12, padding: 12, border: '2px dashed #cbd5e1', borderRadius: 8 }}>
        Read via ref: <strong>{readValue || '—'}</strong>
      </div>
    </section>
  );
}
export default RefDemo;
