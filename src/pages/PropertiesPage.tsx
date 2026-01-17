import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Grid, List, SlidersHorizontal, X } from 'lucide-react';
import { PropertyCard } from '../components/PropertyCard';
import { usePropertyStore } from '../store/propertyStore';
import { locations, propertyTypes, bedroomOptions, priceRanges } from '../data/mockProperties';
import type { OperationType, PropertyType } from '../types/property';
import styles from './PropertiesPage.module.css';

export function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setFilters, getFilteredProperties, clearFilters } = usePropertyStore();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Filter states
  const [operationType, setOperationType] = useState<OperationType | ''>(
    (searchParams.get('operacion') as OperationType) || ''
  );
  const [location, setLocation] = useState(searchParams.get('ubicacion') || '');
  const [propertyType, setPropertyType] = useState(searchParams.get('tipo') || '');
  const [bedrooms, setBedrooms] = useState(searchParams.get('dormitorios') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('precioMax') || '');

  useEffect(() => {
    setFilters({
      operationType: operationType || undefined,
      propertyType: (propertyType as PropertyType) || undefined,
      location: location || undefined,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      maxPrice: maxPrice ? parseInt(maxPrice) : undefined,
    });
  }, [operationType, location, propertyType, bedrooms, maxPrice, setFilters]);

  const filteredProperties = getFilteredProperties();

  const handleClearFilters = () => {
    setOperationType('');
    setLocation('');
    setPropertyType('');
    setBedrooms('');
    setMaxPrice('');
    clearFilters();
    setSearchParams({});
  };

  const activeFiltersCount = [operationType, location, propertyType, bedrooms, maxPrice].filter(Boolean).length;

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Propiedades</h1>
          <p>
            Explorá nuestra selección de {filteredProperties.length} propiedades disponibles
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.toolbar}>
          <button
            className={`btn btn-outline btn-sm ${styles.filterToggle}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} />
            Filtros
            {activeFiltersCount > 0 && (
              <span className={styles.filterCount}>{activeFiltersCount}</span>
            )}
          </button>

          <div className={styles.toolbarRight}>
            <span className={styles.resultCount}>
              {filteredProperties.length} propiedades
            </span>

            <div className={styles.viewToggle}>
              <button
                className={viewMode === 'grid' ? styles.active : ''}
                onClick={() => setViewMode('grid')}
              >
                <Grid size={18} />
              </button>
              <button
                className={viewMode === 'list' ? styles.active : ''}
                onClick={() => setViewMode('list')}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className={`${styles.filters} ${showFilters ? styles.open : ''}`}>
          <div className={styles.filtersHeader}>
            <h3>Filtros</h3>
            {activeFiltersCount > 0 && (
              <button className={styles.clearFilters} onClick={handleClearFilters}>
                <X size={14} />
                Limpiar
              </button>
            )}
          </div>

          <div className={styles.filtersGrid}>
            <div className="form-group">
              <label>Operación</label>
              <select
                value={operationType}
                onChange={(e) => setOperationType(e.target.value as OperationType | '')}
              >
                <option value="">Todas</option>
                <option value="venta">Venta</option>
                <option value="alquiler">Alquiler</option>
              </select>
            </div>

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
          </div>
        </div>

        {filteredProperties.length > 0 ? (
          <div className={`${styles.propertiesGrid} ${viewMode === 'list' ? styles.listView : ''}`}>
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No se encontraron propiedades</h3>
            <p>Intenta ajustar los filtros para ver más resultados.</p>
            <button className="btn btn-primary" onClick={handleClearFilters}>
              Limpiar Filtros
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
