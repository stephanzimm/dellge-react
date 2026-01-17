import { Link } from 'react-router-dom';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroBg}>
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80"
          alt="Luxury Home"
        />
        <div className={styles.heroOverlay}></div>
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroBadge}>Córdoba, Argentina</div>
        <h1>
          Descubrí tu <em>hogar</em> perfecto
        </h1>
        <p>
          Somos líderes en el mercado inmobiliario, ofreciendo propiedades
          exclusivas con un servicio de excelencia que supera expectativas.
        </p>
        <div className={styles.heroCta}>
          <Link to="/propiedades" className="btn btn-primary">
            Ver Propiedades
          </Link>
          <Link to="/contacto" className="btn btn-outline">
            Agendar Consulta
          </Link>
        </div>
      </div>

      <div className={styles.scrollIndicator}>
        <span>Scroll</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
}
