import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, Search, X, Check, Phone, Mail, MessageSquare,
  User, Calendar, Filter, ChevronDown, Building
} from 'lucide-react';
import { AdminNav } from '../components';
import { useLeadStore } from '../store/leadStore';
import { useAgentStore } from '../store/agentStore';
import { usePropertyStore } from '../store/propertyStore';
import type { Lead, LeadFormData, LeadStatus, LeadSource } from '../types/lead';
import styles from './AdminPage.module.css';
import leadStyles from './LeadsAdminPage.module.css';

const statusConfig: Record<LeadStatus, { label: string; class: string }> = {
  new: { label: 'Nuevo', class: 'badge-primary' },
  contacted: { label: 'Contactado', class: 'badge-info' },
  qualified: { label: 'Calificado', class: 'badge-warning' },
  visiting: { label: 'Visitando', class: 'badge-warning' },
  negotiating: { label: 'Negociando', class: 'badge-accent' },
  closed: { label: 'Cerrado', class: 'badge-success' },
  lost: { label: 'Perdido', class: 'badge-error' },
};

const sourceLabels: Record<LeadSource, string> = {
  website: 'Sitio Web',
  whatsapp: 'WhatsApp',
  phone: 'Teléfono',
  referral: 'Referido',
  'walk-in': 'Presencial',
  other: 'Otro',
};

const initialFormData: LeadFormData = {
  name: '',
  email: '',
  phone: '',
  message: '',
  propertyId: '',
  source: 'website',
};

export function LeadsAdminPage() {
  const {
    leads,
    addLead,
    updateLead,
    deleteLead,
    updateLeadStatus,
    assignAgent,
    addNote,
    getFilteredLeads,
    filters,
    setFilters,
    clearFilters,
  } = useLeadStore();

  const { agents, getActiveAgents } = useAgentStore();
  const { properties } = usePropertyStore();

  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState<Lead | null>(null);
  const [formData, setFormData] = useState<LeadFormData>(initialFormData);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [newNote, setNewNote] = useState('');

  const filteredLeads = getFilteredLeads().filter((lead) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      lead.name.toLowerCase().includes(search) ||
      lead.email.toLowerCase().includes(search) ||
      lead.phone.includes(searchTerm)
    );
  });

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === 'new').length,
    inProgress: leads.filter((l) => ['contacted', 'qualified', 'visiting', 'negotiating'].includes(l.status)).length,
    closed: leads.filter((l) => l.status === 'closed').length,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addLead(formData);
    setShowModal(false);
    setFormData(initialFormData);
  };

  const handleDelete = (id: string) => {
    deleteLead(id);
    setDeleteConfirm(null);
  };

  const handleAddNote = (leadId: string) => {
    if (newNote.trim()) {
      addNote(leadId, newNote.trim());
      setNewNote('');
    }
  };

  const getAgentName = (agentId?: string) => {
    if (!agentId) return 'Sin asignar';
    const agent = agents.find((a) => a.id === agentId);
    return agent?.name || 'Sin asignar';
  };

  const getPropertyTitle = (propertyId?: string) => {
    if (!propertyId) return null;
    const property = properties.find((p) => p.id === propertyId);
    return property?.title || null;
  };

  return (
    <div className={styles.page}>
      <AdminNav />
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Gestión de Leads</h1>
          <p>Administra los contactos y consultas de clientes potenciales</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} />
          Nuevo Lead
        </button>
      </div>

      <div className={styles.container}>
        {/* Stats Cards */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>
              <User size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.total}</span>
              <span className={styles.statLabel}>Total Leads</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.success}`}>
              <MessageSquare size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.new}</span>
              <span className={styles.statLabel}>Nuevos</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.warning}`}>
              <Phone size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.inProgress}</span>
              <span className={styles.statLabel}>En Proceso</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.error}`}>
              <Check size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.closed}</span>
              <span className={styles.statLabel}>Cerrados</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Search size={18} />
            <input
              type="text"
              placeholder="Buscar por nombre, email o teléfono..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filters.status || ''}
            onChange={(e) => setFilters({ ...filters, status: e.target.value as LeadStatus || undefined })}
            className={styles.filterSelect}
          >
            <option value="">Todos los estados</option>
            <option value="new">Nuevo</option>
            <option value="contacted">Contactado</option>
            <option value="qualified">Calificado</option>
            <option value="visiting">Visitando</option>
            <option value="negotiating">Negociando</option>
            <option value="closed">Cerrado</option>
            <option value="lost">Perdido</option>
          </select>

          <select
            value={filters.source || ''}
            onChange={(e) => setFilters({ ...filters, source: e.target.value as LeadSource || undefined })}
            className={styles.filterSelect}
          >
            <option value="">Todas las fuentes</option>
            <option value="website">Sitio Web</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="phone">Teléfono</option>
            <option value="referral">Referido</option>
            <option value="walk-in">Presencial</option>
          </select>

          {(filters.status || filters.source) && (
            <button className="btn btn-outline btn-sm" onClick={clearFilters}>
              <X size={16} />
              Limpiar
            </button>
          )}
        </div>

        {/* Leads Table */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Contacto</th>
                <th>Fuente</th>
                <th>Propiedad</th>
                <th>Estado</th>
                <th>Agente</th>
                <th>Fecha</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <div className={leadStyles.contactCell}>
                      <strong>{lead.name}</strong>
                      <span className={leadStyles.contactInfo}>
                        <Mail size={12} /> {lead.email}
                      </span>
                      <span className={leadStyles.contactInfo}>
                        <Phone size={12} /> {lead.phone}
                      </span>
                    </div>
                  </td>
                  <td>
                    <span className={leadStyles.sourceTag}>
                      {sourceLabels[lead.source]}
                    </span>
                  </td>
                  <td>
                    {lead.propertyId ? (
                      <Link to={`/propiedad/${lead.propertyId}`} className={leadStyles.propertyLink}>
                        <Building size={14} />
                        {getPropertyTitle(lead.propertyId)?.substring(0, 25)}...
                      </Link>
                    ) : (
                      <span className={leadStyles.noProperty}>Consulta general</span>
                    )}
                  </td>
                  <td>
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value as LeadStatus)}
                      className={`badge ${statusConfig[lead.status].class}`}
                      style={{ cursor: 'pointer', border: 'none', padding: '0.35rem 0.5rem' }}
                    >
                      <option value="new">Nuevo</option>
                      <option value="contacted">Contactado</option>
                      <option value="qualified">Calificado</option>
                      <option value="visiting">Visitando</option>
                      <option value="negotiating">Negociando</option>
                      <option value="closed">Cerrado</option>
                      <option value="lost">Perdido</option>
                    </select>
                  </td>
                  <td>
                    <select
                      value={lead.assignedAgentId || ''}
                      onChange={(e) => assignAgent(lead.id, e.target.value)}
                      className={leadStyles.agentSelect}
                    >
                      <option value="">Sin asignar</option>
                      {getActiveAgents().map((agent) => (
                        <option key={agent.id} value={agent.id}>
                          {agent.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <span className={leadStyles.date}>
                      {new Date(lead.createdAt).toLocaleDateString('es-AR')}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actions}>
                      <button
                        className={styles.actionBtn}
                        onClick={() => setShowDetailModal(lead)}
                        title="Ver detalle"
                      >
                        <MessageSquare size={16} />
                      </button>
                      {deleteConfirm === lead.id ? (
                        <>
                          <button
                            className={`${styles.actionBtn} ${styles.confirm}`}
                            onClick={() => handleDelete(lead.id)}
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
                          onClick={() => setDeleteConfirm(lead.id)}
                          title="Eliminar"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLeads.length === 0 && (
            <div className="empty-state">
              <h3>No se encontraron leads</h3>
              <p>Intenta ajustar los filtros o crea un nuevo lead.</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Lead Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Nuevo Lead</h3>
              <button className="btn btn-icon btn-outline" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="Nombre completo"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      placeholder="email@ejemplo.com"
                    />
                  </div>

                  <div className="form-group">
                    <label>Teléfono</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      placeholder="+54 351 123-4567"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Fuente</label>
                    <select
                      value={formData.source}
                      onChange={(e) => setFormData({ ...formData, source: e.target.value as LeadSource })}
                    >
                      <option value="website">Sitio Web</option>
                      <option value="whatsapp">WhatsApp</option>
                      <option value="phone">Teléfono</option>
                      <option value="referral">Referido</option>
                      <option value="walk-in">Presencial</option>
                      <option value="other">Otro</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Propiedad (opcional)</label>
                    <select
                      value={formData.propertyId || ''}
                      onChange={(e) => setFormData({ ...formData, propertyId: e.target.value || undefined })}
                    >
                      <option value="">Consulta general</option>
                      {properties.map((property) => (
                        <option key={property.id} value={property.id}>
                          {property.title.substring(0, 40)}...
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Mensaje</label>
                  <textarea
                    value={formData.message || ''}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Mensaje o consulta del cliente..."
                    rows={4}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Crear Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Lead Detail Modal */}
      {showDetailModal && (
        <div className="modal-overlay" onClick={() => setShowDetailModal(null)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Detalle del Lead</h3>
              <button className="btn btn-icon btn-outline" onClick={() => setShowDetailModal(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className={leadStyles.detailGrid}>
                <div className={leadStyles.detailItem}>
                  <label>Nombre</label>
                  <p>{showDetailModal.name}</p>
                </div>
                <div className={leadStyles.detailItem}>
                  <label>Email</label>
                  <p>{showDetailModal.email}</p>
                </div>
                <div className={leadStyles.detailItem}>
                  <label>Teléfono</label>
                  <p>{showDetailModal.phone}</p>
                </div>
                <div className={leadStyles.detailItem}>
                  <label>Fuente</label>
                  <p>{sourceLabels[showDetailModal.source]}</p>
                </div>
                <div className={leadStyles.detailItem}>
                  <label>Estado</label>
                  <span className={`badge ${statusConfig[showDetailModal.status].class}`}>
                    {statusConfig[showDetailModal.status].label}
                  </span>
                </div>
                <div className={leadStyles.detailItem}>
                  <label>Agente Asignado</label>
                  <p>{getAgentName(showDetailModal.assignedAgentId)}</p>
                </div>
              </div>

              {showDetailModal.message && (
                <div className={leadStyles.messageSection}>
                  <label>Mensaje</label>
                  <p>{showDetailModal.message}</p>
                </div>
              )}

              {showDetailModal.propertyId && (
                <div className={leadStyles.propertySection}>
                  <label>Propiedad de Interés</label>
                  <Link to={`/propiedad/${showDetailModal.propertyId}`} className={leadStyles.propertyLink}>
                    <Building size={16} />
                    {getPropertyTitle(showDetailModal.propertyId)}
                  </Link>
                </div>
              )}

              <div className={leadStyles.notesSection}>
                <label>Notas</label>
                {showDetailModal.notes ? (
                  <div className={leadStyles.notes}>
                    {showDetailModal.notes.split('\n\n').map((note, i) => (
                      <p key={i}>{note}</p>
                    ))}
                  </div>
                ) : (
                  <p className={leadStyles.noNotes}>Sin notas</p>
                )}
                <div className={leadStyles.addNote}>
                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Agregar una nota..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddNote(showDetailModal.id);
                      }
                    }}
                  />
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddNote(showDetailModal.id)}
                    disabled={!newNote.trim()}
                  >
                    Agregar
                  </button>
                </div>
              </div>

              <div className={leadStyles.timestamps}>
                <span>Creado: {new Date(showDetailModal.createdAt).toLocaleString('es-AR')}</span>
                {showDetailModal.contactedAt && (
                  <span>Contactado: {new Date(showDetailModal.contactedAt).toLocaleString('es-AR')}</span>
                )}
                {showDetailModal.closedAt && (
                  <span>Cerrado: {new Date(showDetailModal.closedAt).toLocaleString('es-AR')}</span>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowDetailModal(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
