import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" onClick={closeMenu}>
          {/* Aquí puedes colocar tu isotipo cuando quieras:
          <img src="/logo-bricdev.png" alt="BricDev" className="nav-logo" /> */}
          <span className="brand-text">
            <span className="brand-bric">Bric</span>
            <span className="brand-dev">Dev</span>
          </span>
        </Link>
      </div>

      {/* Botón de hamburguesa para móviles */}
      <div
        className={`menu-icon ${isOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        aria-label="Menú de navegación"
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Lista de enlaces */}
      <ul className={isOpen ? 'nav-links active' : 'nav-links'}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/servicios" onClick={closeMenu}>
            Servicios
          </NavLink>
        </li>
        <li>
          <NavLink to="/portafolio" onClick={closeMenu}>
            Portafolio
          </NavLink>
        </li>
        <li>
          <NavLink to="/nosotros" onClick={closeMenu}>
            Nosotros
          </NavLink>
        </li>
        <li>
          <NavLink to="/contactos" className="nav-btn" onClick={closeMenu}>
            Contactos
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;