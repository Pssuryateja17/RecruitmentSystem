import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Recruit System</h2>
      <ul className="nav-links">
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/jobs">View Jobs</Link></li>
        <li><Link to="/add-job">Post a Job</Link></li>
        <li><Link to="/candidates">Candidates</Link></li>
        <li><Link to="/apply">Public Apply</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;