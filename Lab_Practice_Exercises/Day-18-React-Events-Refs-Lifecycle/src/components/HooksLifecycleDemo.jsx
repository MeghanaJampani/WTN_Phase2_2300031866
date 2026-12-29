import { useEffect, useState } from 'react';

function HooksLifecycleDemo() {
  const [count, setCount] = useState(0);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    setLogs((prev) => [...prev, 'useEffect([]) -> mounted (componentDidMount equivalent)']);
    return () => {
      console.log('[HooksLifecycleDemo] cleanup -> unmounted (componentWillUnmount equivalent)');
    };
  }, []);

  useEffect(() => {
    if (count > 0) {
      setLogs((prev) => [...prev, `useEffect([count]) -> updated count to ${count}`]);
    }
  }, [count]);

  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>Exercise 4: useEffect Equivalent</h3>
      <button onClick={() => setCount((c) => c + 1)}>Increment ({count})</button>
      <div className="log" style={{ marginTop: 10 }}>
        {logs.map((entry, idx) => <div key={idx}>{entry}</div>)}
      </div>
    </div>
  );
}
export default HooksLifecycleDemo;
