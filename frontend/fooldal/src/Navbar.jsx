import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="topbar">
      {/* Középen a menü */}
      <nav className="nav">
        <NavLink to="/" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          Főoldal
        </NavLink>

        <NavLink to="/borrendeles" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          Borrendelés
        </NavLink>

        <NavLink to="/bortura" className={({ isActive }) => `navLink ${isActive ? "active" : ""}`}>
          Bortúra
        </NavLink>
      </nav>

      <div className="navRight">
        <Link to="/bejelentkezes" className="navBtn">Bejelentkezés</Link>
      </div>
    </header>
  );
}
