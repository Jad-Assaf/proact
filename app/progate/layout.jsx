import './progate.css';
import SubNav from './_components/SubNav';

/**
 * ProGate section layout.
 * Sits inside the existing ProAct root layout, so the ProAct header and footer stay as they are.
 * Adds the ProGate sub-navigation and its own scoped styles (every class is prefixed "pg-").
 */
export default function ProGateLayout({ children }) {
  return (
    <div className="pg-root">
      <SubNav />
      {children}
    </div>
  );
}
