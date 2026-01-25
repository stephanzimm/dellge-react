import { NavLink } from 'react-router-dom';
import { Building, Users, UserCircle } from 'lucide-react';
import styles from './AdminNav.module.css';

export function AdminNav() {
  return (
    <nav className={styles.nav}>
      <NavLink
        to="/admin"
        end
        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
      >
        <Building size={18} />
        Propiedades
      </NavLink>
      <NavLink
        to="/admin/leads"
        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
      >
        <Users size={18} />
        Leads
      </NavLink>
      <NavLink
        to="/admin/agentes"
        className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
      >
        <UserCircle size={18} />
        Agentes
      </NavLink>
    </nav>
  );
}
