import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize, MapPin } from 'lucide-react';
import type { Property } from '../types/property';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = () => {
    if (property.priceType === 'consultar' || !property.price) {
      return 'Consultar Valor';
    }
    return `USD ${property.price.toLocaleString()}`;
  };

  const getBadgeClass = () => {
    if (property.status === 'rented') return styles.badgeRented;
    if (property.status === 'sold') return styles.badgeSold;
    if (property.operationType === 'venta') return styles.badgeSale;
    return styles.badgeRent;
  };

  const getBadgeText = () => {
    if (property.status === 'rented') return 'Alquilado';
    if (property.status === 'sold') return 'Vendido';
    return property.operationType === 'venta' ? 'Venta' : 'Alquiler';
  };

  const primaryImage = property.images.find(img => img.isPrimary) || property.images[0];

  return (
    <Link to={`/propiedad/${property.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img
          src={primaryImage?.url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'}
          alt={property.title}
          className={styles.image}
        />
        <span className={`${styles.badge} ${getBadgeClass()}`}>
          {getBadgeText()}
        </span>
        <div className={styles.priceOverlay}>
          <span className={styles.price}>{formatPrice()}</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.location}>
          <MapPin size={14} />
          {property.location.neighborhood}
        </div>
        <h3 className={styles.title}>{property.title}</h3>

        <div className={styles.features}>
          <div className={styles.feature}>
            <Bed size={18} />
            <span>{property.features.bedrooms} Dorm</span>
          </div>
          <div className={styles.feature}>
            <Bath size={18} />
            <span>{property.features.bathrooms} Baños</span>
          </div>
          <div className={styles.feature}>
            <Maximize size={18} />
            <span>{property.features.area} m²</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
