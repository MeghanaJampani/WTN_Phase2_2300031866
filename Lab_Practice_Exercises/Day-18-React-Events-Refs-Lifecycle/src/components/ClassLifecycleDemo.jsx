import { Component } from 'react';

class ClassLifecycleDemo extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0, logs: ['constructor() called'] };
  }

  componentDidMount() {
    this.appendLog('componentDidMount() called');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      this.appendLog(`componentDidUpdate() -> count changed ${prevState.count} -> ${this.state.count}`);
    }
  }

  componentWillUnmount() {
    console.log('[ClassLifecycleDemo] componentWillUnmount() called');
  }

  appendLog(message) {
    this.setState((prev) => ({ logs: [...prev.logs, message] }));
  }

  render() {
    return (
      <div className="panel">
        <h3 style={{ marginTop: 0 }}>Exercise 3: Class Lifecycle</h3>
        <button onClick={() => this.setState((s) => ({ count: s.count + 1 }))}>
          Increment ({this.state.count})
        </button>
        <div className="log" style={{ marginTop: 10 }}>
          {this.state.logs.map((entry, idx) => <div key={idx}>{entry}</div>)}
        </div>
      </div>
    );
  }
}
export default ClassLifecycleDemo;
