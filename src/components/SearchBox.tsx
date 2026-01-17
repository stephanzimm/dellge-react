import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { locations, propertyTypes, bedroomOptions, priceRanges } from '../data/mockProperties';
import type { OperationType } from '../types/property';
import styles from './SearchBox.module.css';

export function SearchBox() {
  const navigate = useNavigate();
  const [operationType, setOperationType] = useState<OperationType>('venta');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const params = new URLSearchParams();
    params.set('operacion', operationType);
    if (location) params.set('ubicacion', location);
    if (propertyType) params.set('tipo', propertyType);
    if (bedrooms) params.set('dormitorios', bedrooms);
    if (maxPrice) params.set('precioMax', maxPrice);

    navigate(`/propiedades?${params.toString()}`);
  };

  return (
    <section className={styles.searchSection}>
      <div className={styles.searchContainer}>
        <div className={styles.searchHeader}>
          <h3>Encontrá tu propiedad ideal</h3>
          <div className={styles.searchTabs}>
            <button
              className={`${styles.searchTab} ${operationType === 'venta' ? styles.active : ''}`}
              onClick={() => setOperationType('venta')}
            >
              Comprar
            </button>
            <button
              className={`${styles.searchTab} ${operationType === 'alquiler' ? styles.active : ''}`}
              onClick={() => setOperationType('alquiler')}
            >
              Alquilar
            </button>
          </div>
        </div>

        <form className={styles.searchForm} onSubmit={handleSearch}>
          <div className="form-group">
            <label>Ubicación</label>
            <select value={location} onChange={(e) => setLocation(e.target.value)}>
              {locations.map((loc) => (
                <option key={loc} value={loc === 'Todas las localidades' ? '' : loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Tipo de Propiedad</label>
            <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
              {propertyTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Dormitorios</label>
            <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
              {bedroomOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Precio máximo</label>
            <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className={`btn btn-primary ${styles.searchBtn}`}>
            <Search size={18} />
            Buscar
          </button>
        </form>
      </div>
    </section>
  );
}
