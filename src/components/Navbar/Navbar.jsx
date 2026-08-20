import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">AI Assistant</h2>

      <div className="nav-links">
        <NavLink to="/" className="link">Home</NavLink>
        <NavLink to="/chat" className="link">Chat</NavLink>
        <NavLink to="/voice" className="link">Voice</NavLink>
        <NavLink to="/settings" className="link">Settings</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;