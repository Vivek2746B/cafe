import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { totalItems } = useCart();

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
        Caffeine Cove

        </Link>

        <div className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={closeMenu}>Home</Link>
          <Link to="/menu" className="navbar-link" onClick={closeMenu}>Menu</Link>
          <Link to="/contact" className="navbar-link" onClick={closeMenu}>Contact</Link>
          <Link to="/cart" className="navbar-link navbar-cart" onClick={closeMenu}>
            Order
            {totalItems > 0 && <span className="navbar-cart-count">{totalItems}</span>}
          </Link>
        </div>

        <button
          className="navbar-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggle-icon">&#9776;</span>
        </button>
      </div>
    </nav>
  );
};
export default Navbar;
