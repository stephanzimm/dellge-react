import { Link } from 'react-router-dom';
import { Home, Key, Calculator, Users, ArrowRight } from 'lucide-react';
import { Hero } from '../components/Hero';
import { SearchBox } from '../components/SearchBox';
import { PropertyCard } from '../components/PropertyCard';
import { usePropertyStore } from '../store/propertyStore';
import styles from './HomePage.module.css';

export function HomePage() {
  const { getFeaturedProperties, getOpportunities } = usePropertyStore();
  const featuredProperties = getFeaturedProperties().slice(0, 6);
  const opportunities = getOpportunities().slice(0, 3);

  const stats = [
    { number: '15+', label: 'Años de Experiencia' },
    { number: '500+', label: 'Propiedades Vendidas' },
    { number: '98%', label: 'Clientes Satisfechos' },
    { number: '50+', label: 'Propiedades Activas' },
  ];

  const services = [
    {
      icon: Home,
      title: 'Venta de Propiedades',
      description: 'Maximizamos el valor de tu propiedad con estrategias de marketing premium y negociación experta.',
    },
    {
      icon: Key,
      title: 'Alquileres',
      description: 'Encontramos el inquilino ideal para tu propiedad con procesos de selección rigurosos.',
    },
    {
      icon: Calculator,
      title: 'Tasaciones',
      description: 'Valuaciones precisas basadas en análisis de mercado y metodología profesional certificada.',
    },
    {
      icon: Users,
      title: 'Asesoramiento',
      description: 'Orientación personalizada en cada etapa de tu decisión inmobiliaria con total transparencia.',
    },
  ];

  return (
    <>
      <Hero />
      <SearchBox />

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statItem}>
              <div className={styles.statNumber}>{stat.number}</div>
              <div className={styles.statLabel}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Properties */}
      <section className={`section ${styles.properties}`}>
        <div className="section-header">
          <div className="section-title">
            <div className="section-subtitle">Propiedades Destacadas</div>
            <h2>Selección exclusiva de inmuebles premium</h2>
          </div>
          <Link to="/propiedades" className="btn btn-outline">
            Ver Todas <ArrowRight size={16} />
          </Link>
        </div>

        <div className={styles.propertiesGrid}>
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className={`section ${styles.services}`}>
        <div className="section-header" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div className="section-title" style={{ maxWidth: '600px', textAlign: 'center' }}>
            <div className="section-subtitle">Nuestros Servicios</div>
            <h2>Soluciones integrales para tus necesidades inmobiliarias</h2>
          </div>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>
                <service.icon size={28} />
              </div>
              <h4>{service.title}</h4>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Opportunities Section */}
      {opportunities.length > 0 && (
        <section className={`section ${styles.opportunities}`}>
          <div className="section-header">
            <div className="section-title">
              <div className="section-subtitle">Oportunidades</div>
              <h2>Inversiones con alto potencial de retorno</h2>
            </div>
            <Link to="/propiedades?oportunidad=true" className="btn btn-outline">
              Ver Todas <ArrowRight size={16} />
            </Link>
          </div>

          <div className={styles.opportunitiesGrid}>
            {opportunities.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>
            ¿Listo para encontrar tu <em>próximo hogar</em>?
          </h2>
          <p>
            Nuestro equipo de expertos está disponible para ayudarte a encontrar
            la propiedad perfecta o vender tu inmueble al mejor precio del mercado.
          </p>
          <div className={styles.ctaButtons}>
            <a href="tel:+543517070999" className="btn btn-primary">
              Llamar Ahora
            </a>
            <a href="mailto:dellgeinmo@gmail.com" className="btn btn-outline">
              Enviar Email
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
