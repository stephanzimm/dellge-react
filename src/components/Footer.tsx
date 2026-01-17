import { Link } from 'react-router-dom';
import { Facebook, Instagram, Phone, Mail, MapPin, Clock } from 'lucide-react';
import styles from './Footer.module.css';
import dellgeLogo from '../assets/dellge-logo.png';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerBrand}>
          <Link to="/" className={styles.logo}>
            <img
              src={dellgeLogo}
              alt="DELLGE Inmobiliaria"
              className={styles.logoImage}
            />
          </Link>
          <p>
            Trabajamos por y para su tranquilidad. Más de 15 años brindando
            servicios inmobiliarios de excelencia en Córdoba.
          </p>
          <div className={styles.socialLinks}>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <Facebook size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        <div className={styles.footerLinks}>
          <h5>Navegación</h5>
          <ul>
            <li><Link to="/propiedades">Propiedades</Link></li>
            <li><Link to="/propiedades?operacion=alquiler">Alquileres</Link></li>
            <li><Link to="/propiedades?operacion=venta">Ventas</Link></li>
            <li><Link to="/tasaciones">Tasaciones</Link></li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h5>Servicios</h5>
          <ul>
            <li><Link to="/propiedades?operacion=venta">Comprar</Link></li>
            <li><Link to="/propiedades?operacion=alquiler">Alquilar</Link></li>
            <li><Link to="/tasaciones">Tasar Propiedad</Link></li>
            <li><Link to="/contacto">Publicar Propiedad</Link></li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h5>Contacto</h5>
          <ul className={styles.contactList}>
            <li>
              <MapPin size={16} />
              <span>A. Avalos 804, Córdoba Capital</span>
            </li>
            <li>
              <Phone size={16} />
              <a href="tel:+543517070999">351 7070999</a>
            </li>
            <li>
              <Mail size={16} />
              <a href="mailto:dellgeinmo@gmail.com">dellgeinmo@gmail.com</a>
            </li>
            <li>
              <Clock size={16} />
              <span>Lun - Vie: 10 a 18 hs</span>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Dellge Inmobiliaria. Todos los derechos reservados.</p>
        <p>Desarrollado con React</p>
      </div>
    </footer>
  );
}
