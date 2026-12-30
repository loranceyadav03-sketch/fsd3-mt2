import { NavLink } from "react-router-dom";

export default function Navbar() {
  return <header className="navbar">
    <NavLink to="/" className="brand"><span className="brand-icon">⌕</span> Campus<span>Connect</span></NavLink>
    <nav>
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/browse">Browse items</NavLink>
      <NavLink to="/events">Events</NavLink>
      <NavLink to="/report" className="nav-cta">+ Report item</NavLink>
    </nav>
  </header>;
}
