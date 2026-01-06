import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-primary px-3 mb-4">
      <Link className="navbar-brand" to="/">My Profile</Link>
      <div className="navbar-nav">
        <Link className="nav-link" to="/">Home</Link>
        <Link className="nav-link" to="/hobby">Hobby</Link>
      </div>
    </nav>
  );
}
export default Navbar;