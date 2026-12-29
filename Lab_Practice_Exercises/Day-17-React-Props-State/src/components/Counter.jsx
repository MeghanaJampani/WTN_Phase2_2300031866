import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <section className="panel">
      <h2 style={{ marginTop: 0 }}>Exercise 2: Counter (useState)</h2>
      <div className="row">
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <strong style={{ fontSize: '1.4rem', minWidth: 40, textAlign: 'center' }}>{count}</strong>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
        <button className="secondary" onClick={() => setCount(0)}>Reset</button>
      </div>
    </section>
  );
}
export default Counter;
