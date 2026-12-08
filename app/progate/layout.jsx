import './progate.css';
import SubNav from './_components/SubNav';

export default function ProGateLayout({ children }) {
  return (
    <div className="pg-root">
      <SubNav />
      {children}
    </div>
  );
}
