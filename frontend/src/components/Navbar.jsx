import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        <h1 className="logo">MindCare</h1>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/motivation">Motivation</Link></li>
          <li><Link to="/chat">Anonymous Chat</Link></li>
          <li><Link to="/volunteer">Volunteer</Link></li>
          <li><Link to="/selfcare">Self Care</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;