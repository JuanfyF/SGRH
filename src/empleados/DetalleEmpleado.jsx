import React, { useEffect, useState, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import useEmpleados from '../hooks/useEmpleados';
import { FormSkeleton } from '../components/Skeleton';

const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const EditIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
);

export default function DetalleEmpleado() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { obtenerEmpleado } = useEmpleados();
  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarEmpleado = useCallback(async () => {
    try {
      setLoading(true);
      const data = await obtenerEmpleado(id);
      setEmpleado(data);
    } catch {
      setError('Error al cargar empleado');
    } finally {
      setLoading(false);
    }
  }, [id, obtenerEmpleado]);

  useEffect(() => {
    cargarEmpleado();
  }, [cargarEmpleado]);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="page-content">
        <FormSkeleton />
      </div>
    );
  }

  if (error || !empleado) {
    return (
      <div className="page-content">
        <div className="alert alert-danger">{error || 'Empleado no encontrado'}</div>
        <Link to="/" className="btn btn-secondary">
          <ArrowLeftIcon/>
          Volver al listado
        </Link>
      </div>
    );
  }

  const initials = empleado.nombre
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="page-content animate-in">
      <div className="page-header">
        <Link to="/" className="btn btn-ghost" style={{ marginBottom: 'var(--space-md)' }}>
          <ArrowLeftIcon/>
          Volver al listado
        </Link>
        <h1 className="page-title">Detalle del empleado</h1>
        <p className="page-subtitle">Información completa del empleado</p>
      </div>

      <div className="card detail-card">
        <div className="detail-header">
          <div className="detail-avatar" aria-hidden="true">
            {initials}
          </div>
          <div>
            <h2 className="detail-name">{empleado.nombre}</h2>
            <span className="detail-id">#{empleado.idEmpleado}</span>
          </div>
        </div>

        <div className="detail-grid">
          <div className="detail-item">
            <div className="detail-label">Departamento</div>
            <div className="detail-value">
              <span className="table-department">{empleado.departamento}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-label">Sueldo mensual</div>
            <div className="detail-value salary">
              {formatCurrency(empleado.sueldo)}
            </div>
          </div>
        </div>

        <div className="detail-actions">
          <Link to={`/editar/${empleado.idEmpleado}`} className="btn btn-primary">
            <EditIcon/>
            Editar empleado
          </Link>
          <Link to="/" className="btn btn-secondary">
            Volver
          </Link>
        </div>
      </div>
    </div>
  );
}
