import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bed, Bath, Maximize, MapPin, Phone, Mail, Share2, Heart, Check } from 'lucide-react';
import { usePropertyStore } from '../store/propertyStore';
import { PropertyCard } from '../components/PropertyCard';
import styles from './PropertyDetailPage.module.css';

export function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getPropertyById, properties } = usePropertyStore();
  const property = getPropertyById(id || '');

  if (!property) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <h1>Propiedad no encontrada</h1>
          <p>La propiedad que buscas no existe o fue eliminada.</p>
          <Link to="/propiedades" className="btn btn-primary">
            Ver Propiedades
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = () => {
    if (property.priceType === 'consultar' || !property.price) {
      return 'Consultar Valor';
    }
    return `USD ${property.price.toLocaleString()}`;
  };

  const similarProperties = properties
    .filter(
      (p) =>
        p.id !== property.id &&
        p.operationType === property.operationType &&
        p.status === 'available'
    )
    .slice(0, 3);

  const primaryImage = property.images.find((img) => img.isPrimary) || property.images[0];

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <Link to="/propiedades" className={styles.backLink}>
          <ArrowLeft size={20} />
          Volver a propiedades
        </Link>
      </div>

      <div className={styles.container}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img
              src={primaryImage?.url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'}
              alt={property.title}
            />
            <div className={styles.imageOverlay}>
              <span className={styles.badge}>
                {property.operationType === 'venta' ? 'Venta' : 'Alquiler'}
              </span>
            </div>
          </div>
          {property.images.length > 1 && (
            <div className={styles.thumbnails}>
              {property.images.slice(0, 4).map((image) => (
                <div key={image.id} className={styles.thumbnail}>
                  <img src={image.url} alt={image.alt} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.content}>
          <div className={styles.mainContent}>
            <div className={styles.location}>
              <MapPin size={16} />
              {property.location.neighborhood}, {property.location.city}
            </div>

            <h1>{property.title}</h1>

            <div className={styles.price}>{formatPrice()}</div>

            <div className={styles.features}>
              <div className={styles.feature}>
                <Bed size={24} />
                <div>
                  <span className={styles.featureValue}>{property.features.bedrooms}</span>
                  <span className={styles.featureLabel}>Dormitorios</span>
                </div>
              </div>
              <div className={styles.feature}>
                <Bath size={24} />
                <div>
                  <span className={styles.featureValue}>{property.features.bathrooms}</span>
                  <span className={styles.featureLabel}>Baños</span>
                </div>
              </div>
              <div className={styles.feature}>
                <Maximize size={24} />
                <div>
                  <span className={styles.featureValue}>{property.features.area} m²</span>
                  <span className={styles.featureLabel}>Superficie Total</span>
                </div>
              </div>
              {property.features.coveredArea && (
                <div className={styles.feature}>
                  <Maximize size={24} />
                  <div>
                    <span className={styles.featureValue}>{property.features.coveredArea} m²</span>
                    <span className={styles.featureLabel}>Superficie Cubierta</span>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.section}>
              <h3>Descripción</h3>
              <p>{property.description}</p>
            </div>

            {property.amenities.length > 0 && (
              <div className={styles.section}>
                <h3>Comodidades</h3>
                <div className={styles.amenities}>
                  {property.amenities.map((amenity, index) => (
                    <div key={index} className={styles.amenity}>
                      <Check size={16} />
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className={styles.sidebar}>
            <div className={styles.contactCard}>
              <h3>¿Te interesa esta propiedad?</h3>
              <p>Contactanos para más información o coordinar una visita.</p>

              <div className={styles.contactActions}>
                <a href="tel:+543517070999" className="btn btn-primary">
                  <Phone size={18} />
                  Llamar
                </a>
                <a href="mailto:dellgeinmo@gmail.com" className="btn btn-outline">
                  <Mail size={18} />
                  Email
                </a>
              </div>

              <a
                href={`https://wa.me/543517070999?text=Hola, me interesa la propiedad: ${property.title}`}
                className={`btn btn-primary ${styles.whatsappBtn}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>

            <div className={styles.shareCard}>
              <button className="btn btn-outline btn-sm">
                <Share2 size={16} />
                Compartir
              </button>
              <button className="btn btn-outline btn-sm">
                <Heart size={16} />
                Guardar
              </button>
            </div>

            <div className={styles.agentCard}>
              <h4>Exclusivo de</h4>
              <div className={styles.agentInfo}>
                <div className={styles.agentLogo}>D</div>
                <div>
                  <strong>DELLGE Inmobiliaria</strong>
                  <span>Córdoba, Argentina</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {similarProperties.length > 0 && (
        <section className={styles.similar}>
          <div className={styles.similarContainer}>
            <h2>Propiedades similares</h2>
            <div className={styles.similarGrid}>
              {similarProperties.map((prop) => (
                <PropertyCard key={prop.id} property={prop} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
