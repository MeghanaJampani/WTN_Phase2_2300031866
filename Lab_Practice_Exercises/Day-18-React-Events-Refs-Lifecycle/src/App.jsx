import { useState } from 'react';
import EventDemo from './components/EventDemo.jsx';
import RefDemo from './components/RefDemo.jsx';
import ClassLifecycleDemo from './components/ClassLifecycleDemo.jsx';
import HooksLifecycleDemo from './components/HooksLifecycleDemo.jsx';

function App() {
  const [showLifecycles, setShowLifecycles] = useState(true);

  return (
    <main className="container">
      <h1>Day 18 — React Events, Refs & Lifecycle</h1>
      <EventDemo />
      <RefDemo />
      <div>
        <button onClick={() => setShowLifecycles((s) => !s)}>
          {showLifecycles ? 'Unmount Lifecycle Demos' : 'Mount Lifecycle Demos'}
        </button>
      </div>
      {showLifecycles && (
        <>
          <ClassLifecycleDemo />
          <HooksLifecycleDemo />
        </>
      )}
    </main>
  );
}
export default App;
