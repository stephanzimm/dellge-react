import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Edit, Trash2, Eye, Star, TrendingUp, Search,
  Home, Building, Key, DollarSign, X, Check
} from 'lucide-react';
import { AdminNav } from '../components';
import { usePropertyStore } from '../store/propertyStore';
import type { Property, PropertyFormData, PropertyType, OperationType } from '../types/property';
import { propertyTypes } from '../data/mockProperties';
import styles from './AdminPage.module.css';

const initialFormData: PropertyFormData = {
  title: '',
  description: '',
  price: null,
  priceType: 'usd',
  operationType: 'venta',
  propertyType: 'casa',
  status: 'available',
  neighborhood: '',
  city: 'Córdoba',
  address: '',
  bedrooms: 1,
  bathrooms: 1,
  area: 0,
  coveredArea: 0,
  garage: 0,
  amenities: [],
  isFeatured: false,
  isOpportunity: false,
};

export function AdminPage() {
  const {
    properties,
    addProperty,
    updateProperty,
    deleteProperty,
    toggleFeatured,
    toggleOpportunity,
    updatePropertyStatus,
  } = usePropertyStore();

  const [showModal, setShowModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [formData, setFormData] = useState<PropertyFormData>(initialFormData);
  const [imageUrls, setImageUrls] = useState<string[]>(['']);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.neighborhood.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filterStatus || property.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: properties.length,
    available: properties.filter((p) => p.status === 'available').length,
    rented: properties.filter((p) => p.status === 'rented').length,
    sold: properties.filter((p) => p.status === 'sold').length,
  };

  const openCreateModal = () => {
    setEditingProperty(null);
    setFormData(initialFormData);
    setImageUrls(['']);
    setShowModal(true);
  };

  const openEditModal = (property: Property) => {
    setEditingProperty(property);
    setFormData({
      title: property.title,
      description: property.description,
      price: property.price,
      priceType: property.priceType,
      operationType: property.operationType,
      propertyType: property.propertyType,
      status: property.status,
      neighborhood: property.location.neighborhood,
      city: property.location.city,
      address: property.location.address || '',
      bedrooms: property.features.bedrooms,
      bathrooms: property.features.bathrooms,
      area: property.features.area,
      coveredArea: property.features.coveredArea || 0,
      garage: property.features.garage || 0,
      amenities: property.amenities,
      isFeatured: property.isFeatured,
      isOpportunity: property.isOpportunity,
    });
    setImageUrls(property.images.map((img) => img.url));
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validImageUrls = imageUrls.filter((url) => url.trim() !== '');

    if (editingProperty) {
      updateProperty(editingProperty.id, formData);
    } else {
      addProperty(formData, validImageUrls);
    }

    setShowModal(false);
    setFormData(initialFormData);
    setImageUrls(['']);
  };

  const handleDelete = (id: string) => {
    deleteProperty(id);
    setDeleteConfirm(null);
  };

  const addImageUrl = () => {
    setImageUrls([...imageUrls, '']);
  };

  const updateImageUrl = (index: number, value: string) => {
    const newUrls = [...imageUrls];
    newUrls[index] = value;
    setImageUrls(newUrls);
  };

  const removeImageUrl = (index: number) => {
    setImageUrls(imageUrls.filter((_, i) => i !== index));
  };

  const getStatusBadge = (status: Property['status']) => {
    const badges = {
      available: { class: 'badge-success', text: 'Disponible' },
      rented: { class: 'badge-warning', text: 'Alquilado' },
      sold: { class: 'badge-error', text: 'Vendido' },
      reserved: { class: 'badge-primary', text: 'Reservado' },
    };
    return badges[status];
  };

  return (
    <div className={styles.page}>
      <AdminNav />
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Panel de Administración</h1>
          <p>Gestiona las propiedades de Dellge Inmobiliaria</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          Nueva Propiedad
        </button>
      </div>

      <div className={styles.container}>
        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <Building size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.total}</span>
              <span className={styles.statLabel}>Total Propiedades</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.success}`}>
              <Home size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.available}</span>
              <span className={styles.statLabel}>Disponibles</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.warning}`}>
              <Key size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.rented}</span>
              <span className={styles.statLabel}>Alquilados</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.error}`}>
              <DollarSign size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.sold}</span>
              <span className={styles.statLabel}>Vendidos</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Buscar propiedades..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">Todos los estados</option>
            <option value="available">Disponible</option>
            <option value="rented">Alquilado</option>
            <option value="sold">Vendido</option>
          </select>
        </div>

        {/* Properties Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Propiedad</th>
                <th>Ubicación</th>
                <th>Precio</th>
                <th>Estado</th>
                <th>Destacado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredProperties.map((property) => (
                <tr key={property.id}>
                  <td>
                    <div className={styles.propertyCell}>
                      <img
                        src={property.images[0]?.url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&q=80'}
                        alt={property.title}
                        className={styles.propertyThumb}
                      />
                      <div>
                        <strong>{property.title}</strong>
                        <span className={styles.propertyType}>
                          {property.operationType === 'venta' ? 'Venta' : 'Alquiler'} •{' '}
                          {propertyTypes.find((t) => t.value === property.propertyType)?.label}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>{property.location.neighborhood}</td>
                  <td>
                    {property.price
                      ? `USD ${property.price.toLocaleString()}`
                      : 'Consultar'}
                  </td>
                  <td>
                    <select
                      value={property.status}
                      onChange={(e) =>
                        updatePropertyStatus(property.id, e.target.value as Property['status'])
                      }
                      className={`badge ${getStatusBadge(property.status).class}`}
                      style={{ cursor: 'pointer', border: 'none', padding: '0.35rem 0.5rem' }}
                    >
                      <option value="available">Disponible</option>
                      <option value="rented">Alquilado</option>
                      <option value="sold">Vendido</option>
                      <option value="reserved">Reservado</option>
                    </select>
                  </td>
                  <td>
                    <div className={styles.toggleButtons}>
                      <button
                        className={`${styles.toggleBtn} ${property.isFeatured ? styles.active : ''}`}
                        onClick={() => toggleFeatured(property.id)}
                        title="Destacada"
                      >
                        <Star size={16} />
                      </button>
                      <button
                        className={`${styles.toggleBtn} ${property.isOpportunity ? styles.active : ''}`}
                        onClick={() => toggleOpportunity(property.id)}
                        title="Oportunidad"
                      >
                        <TrendingUp size={16} />
                      </button>
                    </div>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <Link
                        to={`/propiedad/${property.id}`}
                        className={styles.actionBtn}
                        title="Ver"
                      >
                        <Eye size={16} />
                      </Link>
                      <button
                        className={styles.actionBtn}
                        onClick={() => openEditModal(property)}
                        title="Editar"
                      >
                        <Edit size={16} />
                      </button>
                      {deleteConfirm === property.id ? (
                        <>
                          <button
                            className={`${styles.actionBtn} ${styles.confirm}`}
                            onClick={() => handleDelete(property.id)}
                            title="Confirmar"
                          >
                            <Check size={16} />
                          </button>
                          <button
                            className={styles.actionBtn}
                            onClick={() => setDeleteConfirm(null)}
                            title="Cancelar"
                          >
                            <X size={16} />
                          </button>
                        </>
                      ) : (
                        <button
                          className={`${styles.actionBtn} ${styles.danger}`}
                          onClick={() => setDeleteConfirm(property.id)}
                          title="Eliminar"
                        >
                          <Trash2 size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredProperties.length === 0 && (
            <div className="empty-state">
              <h3>No se encontraron propiedades</h3>
              <p>Intenta ajustar tu búsqueda o crea una nueva propiedad.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProperty ? 'Editar Propiedad' : 'Nueva Propiedad'}</h3>
              <button className="btn btn-icon btn-outline" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Título</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    placeholder="Ej: Departamento 2 ambientes en Palermo"
                  />
                </div>

                <div className="form-group">
                  <label>Descripción</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    placeholder="Describe la propiedad..."
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Operación</label>
                    <select
                      value={formData.operationType}
                      onChange={(e) =>
                        setFormData({ ...formData, operationType: e.target.value as OperationType })
                      }
                    >
                      <option value="venta">Venta</option>
                      <option value="alquiler">Alquiler</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Tipo de Propiedad</label>
                    <select
                      value={formData.propertyType}
                      onChange={(e) =>
                        setFormData({ ...formData, propertyType: e.target.value as PropertyType })
                      }
                    >
                      {propertyTypes.filter((t) => t.value).map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Estado</label>
                    <select
                      value={formData.status}
                      onChange={(e) =>
                        setFormData({ ...formData, status: e.target.value as Property['status'] })
                      }
                    >
                      <option value="available">Disponible</option>
                      <option value="rented">Alquilado</option>
                      <option value="sold">Vendido</option>
                      <option value="reserved">Reservado</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Precio (USD)</label>
                    <input
                      type="number"
                      value={formData.price || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          price: e.target.value ? parseInt(e.target.value) : null,
                          priceType: e.target.value ? 'usd' : 'consultar',
                        })
                      }
                      placeholder="Dejar vacío para 'Consultar'"
                    />
                  </div>

                  <div className="form-group">
                    <label>Barrio</label>
                    <input
                      type="text"
                      value={formData.neighborhood}
                      onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                      required
                      placeholder="Ej: Villa Allende"
                    />
                  </div>

                  <div className="form-group">
                    <label>Ciudad</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Dormitorios</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.bedrooms}
                      onChange={(e) =>
                        setFormData({ ...formData, bedrooms: parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Baños</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.bathrooms}
                      onChange={(e) =>
                        setFormData({ ...formData, bathrooms: parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Superficie Total (m²)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.area}
                      onChange={(e) =>
                        setFormData({ ...formData, area: parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>

                  <div className="form-group">
                    <label>Sup. Cubierta (m²)</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.coveredArea || ''}
                      onChange={(e) =>
                        setFormData({ ...formData, coveredArea: parseInt(e.target.value) || 0 })
                      }
                    />
                  </div>
                </div>

                <div className={styles.imagesSection}>
                  <label>Imágenes (URLs)</label>
                  {imageUrls.map((url, index) => (
                    <div key={index} className={styles.imageInput}>
                      <input
                        type="url"
                        value={url}
                        onChange={(e) => updateImageUrl(index, e.target.value)}
                        placeholder="https://example.com/image.jpg"
                      />
                      {imageUrls.length > 1 && (
                        <button
                          type="button"
                          className="btn btn-icon btn-outline"
                          onClick={() => removeImageUrl(index)}
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                  <button type="button" className="btn btn-outline btn-sm" onClick={addImageUrl}>
                    <Plus size={16} />
                    Agregar imagen
                  </button>
                </div>

                <div className={styles.checkboxRow}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.isFeatured}
                      onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                    />
                    <Star size={16} />
                    Propiedad Destacada
                  </label>

                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.isOpportunity}
                      onChange={(e) => setFormData({ ...formData, isOpportunity: e.target.checked })}
                    />
                    <TrendingUp size={16} />
                    Oportunidad
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProperty ? 'Guardar Cambios' : 'Crear Propiedad'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
