import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Settings } from 'lucide-react';
import styles from './Navbar.module.css';
import dellgeLogo from '../assets/dellge-logo.png';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        <div className={styles.logoWrapper}>
          <img
            src={dellgeLogo}
            alt="DELLGE Inmobiliaria"
            className={styles.logoImage}
          />
          <div className={styles.logoGlow}></div>
        </div>
      </Link>

      <ul className={`${styles.navLinks} ${isMobileMenuOpen ? styles.open : ''}`}>
        <li><Link to="/propiedades">Propiedades</Link></li>
        <li><Link to="/propiedades?operacion=alquiler">Alquileres</Link></li>
        <li><Link to="/propiedades?operacion=venta">Ventas</Link></li>
        <li><Link to="/tasaciones">Tasaciones</Link></li>
        <li><Link to="/nosotros">Nosotros</Link></li>
        <li><Link to="/admin" className={styles.adminLink}><Settings size={16} /> Admin</Link></li>
      </ul>

      <div className={styles.navContact}>
        <a href="tel:+543517070999" className={styles.navPhone}>
          <Phone size={16} />
          +54 9 351 7070999
        </a>
        <Link to="/contacto" className="btn btn-primary btn-sm">
          Contacto
        </Link>
      </div>

      <button
        className={styles.mobileMenuBtn}
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle menu"
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>
    </nav>
  );
}
