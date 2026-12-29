import { useEffect } from 'react';

function withLogger(WrappedComponent, componentName) {
  function LoggedComponent(props) {
    useEffect(() => {
      console.log(`[withLogger HOC] ${componentName} mounted with props:`, props);
      return () => console.log(`[withLogger HOC] ${componentName} unmounted`);
    }, [props]);

    return (
      <div className="panel">
        <span className="hoc-tag">Wrapped by withLogger({componentName})</span>
        <WrappedComponent {...props} />
      </div>
    );
  }
  LoggedComponent.displayName = `withLogger(${componentName})`;
  return LoggedComponent;
}
export default withLogger;
