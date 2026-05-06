import { Users } from 'lucide-react';

function Footer({ totalStudents, activeCount }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>Student Profile Directory @{new Date().getFullYear()}</p>
        <p className="footer-stats">
          <Users className="footer-icon" />
          {totalStudents} students &middot; {activeCount} active
        </p>
      </div>
    </footer>
  );
}

export default Footer;
