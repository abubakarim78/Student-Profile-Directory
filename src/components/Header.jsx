import { GraduationCap } from 'lucide-react';

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <GraduationCap className="header-icon" />
        <h1>Student Profile Directory</h1>
      </div>
    </header>
  );
}

export default Header;