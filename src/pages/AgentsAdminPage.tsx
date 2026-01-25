import { useState } from 'react';
import {
  Plus, Edit, X, Check, Phone, Mail, User,
  MapPin, Briefcase, MessageCircle, Power
} from 'lucide-react';
import { AdminNav } from '../components';
import { useAgentStore } from '../store/agentStore';
import { useLeadStore } from '../store/leadStore';
import { usePropertyStore } from '../store/propertyStore';
import type { Agent, AgentFormData } from '../types/agent';
import type { PropertyType } from '../types/property';
import { propertyTypes } from '../data/mockProperties';
import styles from './AdminPage.module.css';
import agentStyles from './AgentsAdminPage.module.css';

const initialFormData: AgentFormData = {
  name: '',
  email: '',
  phone: '',
  whatsapp: '',
  photo: '',
  bio: '',
  specializations: [],
  neighborhoods: [],
  isActive: true,
};

export function AgentsAdminPage() {
  const {
    agents,
    addAgent,
    updateAgent,
    deleteAgent,
    toggleAgentActive,
    getFilteredAgents,
    filters,
    setFilters,
    clearFilters,
  } = useAgentStore();

  const { leads } = useLeadStore();
  const { properties } = usePropertyStore();

  const [showModal, setShowModal] = useState(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [formData, setFormData] = useState<AgentFormData>(initialFormData);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [neighborhoodInput, setNeighborhoodInput] = useState('');

  const filteredAgents = getFilteredAgents().filter((agent) => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      agent.name.toLowerCase().includes(search) ||
      agent.email.toLowerCase().includes(search)
    );
  });

  const getAgentStats = (agentId: string) => {
    const assignedLeads = leads.filter((l) => l.assignedAgentId === agentId);
    const assignedProperties = properties.filter((p) => p.agentId === agentId);
    return {
      leads: assignedLeads.length,
      activeLeads: assignedLeads.filter((l) => !['closed', 'lost'].includes(l.status)).length,
      properties: assignedProperties.length,
    };
  };

  const stats = {
    total: agents.length,
    active: agents.filter((a) => a.isActive).length,
    totalLeads: leads.filter((l) => l.assignedAgentId).length,
    unassignedLeads: leads.filter((l) => !l.assignedAgentId && l.status === 'new').length,
  };

  const openCreateModal = () => {
    setEditingAgent(null);
    setFormData(initialFormData);
    setShowModal(true);
  };

  const openEditModal = (agent: Agent) => {
    setEditingAgent(agent);
    setFormData({
      name: agent.name,
      email: agent.email,
      phone: agent.phone,
      whatsapp: agent.whatsapp || '',
      photo: agent.photo || '',
      bio: agent.bio || '',
      specializations: agent.specializations || [],
      neighborhoods: agent.neighborhoods || [],
      isActive: agent.isActive,
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAgent) {
      updateAgent(editingAgent.id, formData);
    } else {
      addAgent(formData);
    }
    setShowModal(false);
    setFormData(initialFormData);
  };

  const handleDelete = (id: string) => {
    deleteAgent(id);
    setDeleteConfirm(null);
  };

  const toggleSpecialization = (type: PropertyType) => {
    const current = formData.specializations || [];
    if (current.includes(type)) {
      setFormData({
        ...formData,
        specializations: current.filter((t) => t !== type),
      });
    } else {
      setFormData({
        ...formData,
        specializations: [...current, type],
      });
    }
  };

  const addNeighborhood = () => {
    if (neighborhoodInput.trim() && !formData.neighborhoods?.includes(neighborhoodInput.trim())) {
      setFormData({
        ...formData,
        neighborhoods: [...(formData.neighborhoods || []), neighborhoodInput.trim()],
      });
      setNeighborhoodInput('');
    }
  };

  const removeNeighborhood = (neighborhood: string) => {
    setFormData({
      ...formData,
      neighborhoods: formData.neighborhoods?.filter((n) => n !== neighborhood) || [],
    });
  };

  return (
    <div className={styles.page}>
      <AdminNav />
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h1>Gestión de Agentes</h1>
          <p>Administra el equipo de agentes inmobiliarios</p>
        </div>
        <button className="btn btn-primary" onClick={openCreateModal}>
          <Plus size={18} />
          Nuevo Agente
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
              <span className={styles.statLabel}>Total Agentes</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.success}`}>
              <Power size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.active}</span>
              <span className={styles.statLabel}>Activos</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.warning}`}>
              <Briefcase size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.totalLeads}</span>
              <span className={styles.statLabel}>Leads Asignados</span>
            </div>
          </div>
          <div className={styles.statCard}>
            <div className={`${styles.statIcon} ${styles.error}`}>
              <MessageCircle size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statNumber}>{stats.unassignedLeads}</span>
              <span className={styles.statLabel}>Sin Asignar</span>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <User size={18} />
            <input
              type="text"
              placeholder="Buscar agentes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            value={filters.isActive === undefined ? '' : filters.isActive ? 'active' : 'inactive'}
            onChange={(e) => {
              if (e.target.value === '') {
                setFilters({ ...filters, isActive: undefined });
              } else {
                setFilters({ ...filters, isActive: e.target.value === 'active' });
              }
            }}
            className={styles.filterSelect}
          >
            <option value="">Todos los estados</option>
            <option value="active">Activos</option>
            <option value="inactive">Inactivos</option>
          </select>

          {filters.isActive !== undefined && (
            <button className="btn btn-outline btn-sm" onClick={clearFilters}>
              <X size={16} />
              Limpiar
            </button>
          )}
        </div>

        {/* Agents Grid */}
        <div className={agentStyles.agentsGrid}>
          {filteredAgents.map((agent) => {
            const agentStats = getAgentStats(agent.id);
            return (
              <div key={agent.id} className={`${agentStyles.agentCard} ${!agent.isActive ? agentStyles.inactive : ''}`}>
                <div className={agentStyles.agentHeader}>
                  <div className={agentStyles.agentAvatar}>
                    {agent.photo ? (
                      <img src={agent.photo} alt={agent.name} />
                    ) : (
                      <User size={32} />
                    )}
                  </div>
                  <div className={agentStyles.agentInfo}>
                    <h3>{agent.name}</h3>
                    <span className={`badge ${agent.isActive ? 'badge-success' : 'badge-error'}`}>
                      {agent.isActive ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>

                <div className={agentStyles.agentContact}>
                  <a href={`mailto:${agent.email}`}>
                    <Mail size={14} />
                    {agent.email}
                  </a>
                  <a href={`tel:${agent.phone}`}>
                    <Phone size={14} />
                    {agent.phone}
                  </a>
                  {agent.whatsapp && (
                    <a href={`https://wa.me/${agent.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer">
                      <MessageCircle size={14} />
                      WhatsApp
                    </a>
                  )}
                </div>

                {agent.bio && (
                  <p className={agentStyles.agentBio}>{agent.bio}</p>
                )}

                {agent.specializations && agent.specializations.length > 0 && (
                  <div className={agentStyles.agentTags}>
                    <Briefcase size={14} />
                    {agent.specializations.map((spec) => (
                      <span key={spec} className={agentStyles.tag}>
                        {propertyTypes.find((t) => t.value === spec)?.label || spec}
                      </span>
                    ))}
                  </div>
                )}

                {agent.neighborhoods && agent.neighborhoods.length > 0 && (
                  <div className={agentStyles.agentTags}>
                    <MapPin size={14} />
                    {agent.neighborhoods.slice(0, 3).map((n) => (
                      <span key={n} className={agentStyles.tag}>{n}</span>
                    ))}
                    {agent.neighborhoods.length > 3 && (
                      <span className={agentStyles.tag}>+{agent.neighborhoods.length - 3}</span>
                    )}
                  </div>
                )}

                <div className={agentStyles.agentStats}>
                  <div className={agentStyles.stat}>
                    <span className={agentStyles.statValue}>{agentStats.activeLeads}</span>
                    <span className={agentStyles.statLabel}>Leads Activos</span>
                  </div>
                  <div className={agentStyles.stat}>
                    <span className={agentStyles.statValue}>{agentStats.leads}</span>
                    <span className={agentStyles.statLabel}>Total Leads</span>
                  </div>
                  <div className={agentStyles.stat}>
                    <span className={agentStyles.statValue}>{agentStats.properties}</span>
                    <span className={agentStyles.statLabel}>Propiedades</span>
                  </div>
                </div>

                <div className={agentStyles.agentActions}>
                  <button
                    className={`${styles.actionBtn} ${agent.isActive ? '' : agentStyles.activateBtn}`}
                    onClick={() => toggleAgentActive(agent.id)}
                    title={agent.isActive ? 'Desactivar' : 'Activar'}
                  >
                    <Power size={16} />
                  </button>
                  <button
                    className={styles.actionBtn}
                    onClick={() => openEditModal(agent)}
                    title="Editar"
                  >
                    <Edit size={16} />
                  </button>
                  {deleteConfirm === agent.id ? (
                    <>
                      <button
                        className={`${styles.actionBtn} ${styles.confirm}`}
                        onClick={() => handleDelete(agent.id)}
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
                      onClick={() => setDeleteConfirm(agent.id)}
                      title="Eliminar"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {filteredAgents.length === 0 && (
          <div className="empty-state">
            <h3>No se encontraron agentes</h3>
            <p>Intenta ajustar los filtros o crea un nuevo agente.</p>
          </div>
        )}
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingAgent ? 'Editar Agente' : 'Nuevo Agente'}</h3>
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
                      placeholder="email@dellge.com"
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
                    <label>WhatsApp (opcional)</label>
                    <input
                      type="tel"
                      value={formData.whatsapp || ''}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="+543511234567"
                    />
                  </div>

                  <div className="form-group">
                    <label>Foto URL (opcional)</label>
                    <input
                      type="url"
                      value={formData.photo || ''}
                      onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
                      placeholder="https://example.com/photo.jpg"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Biografía</label>
                  <textarea
                    value={formData.bio || ''}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Breve descripción profesional del agente..."
                    rows={3}
                  />
                </div>

                <div className={agentStyles.formSection}>
                  <label>Especializaciones</label>
                  <div className={agentStyles.specializationGrid}>
                    {propertyTypes.filter((t) => t.value).map((type) => (
                      <label key={type.value} className={agentStyles.specializationOption}>
                        <input
                          type="checkbox"
                          checked={formData.specializations?.includes(type.value as PropertyType) || false}
                          onChange={() => toggleSpecialization(type.value as PropertyType)}
                        />
                        {type.label}
                      </label>
                    ))}
                  </div>
                </div>

                <div className={agentStyles.formSection}>
                  <label>Zonas de Trabajo</label>
                  <div className={agentStyles.neighborhoodInput}>
                    <input
                      type="text"
                      value={neighborhoodInput}
                      onChange={(e) => setNeighborhoodInput(e.target.value)}
                      placeholder="Agregar zona..."
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addNeighborhood();
                        }
                      }}
                    />
                    <button type="button" className="btn btn-outline btn-sm" onClick={addNeighborhood}>
                      <Plus size={16} />
                    </button>
                  </div>
                  {formData.neighborhoods && formData.neighborhoods.length > 0 && (
                    <div className={agentStyles.neighborhoodTags}>
                      {formData.neighborhoods.map((n) => (
                        <span key={n} className={agentStyles.neighborhoodTag}>
                          {n}
                          <button type="button" onClick={() => removeNeighborhood(n)}>
                            <X size={12} />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className={styles.checkboxRow}>
                  <label className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                    />
                    <Power size={16} />
                    Agente Activo
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingAgent ? 'Guardar Cambios' : 'Crear Agente'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
