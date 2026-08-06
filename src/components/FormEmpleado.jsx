import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { empleadoSchema, validate } from '../utils/validators';

const ArrowLeftIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"/>
    <polyline points="12 19 5 12 12 5"/>
  </svg>
);

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
);

const FormEmpleado = ({ empleadoInicial, onSubmit, titulo, textoBoton, isLoading }) => {
  const [empleado, setEmpleado] = useState(empleadoInicial || {
    nombre: "",
    departamento: "",
    sueldo: ""
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const firstErrorRef = useRef(null);

  useEffect(() => {
    if (empleadoInicial) {
      setEmpleado(empleadoInicial);
    }
  }, [empleadoInicial]);

  useEffect(() => {
    if (Object.keys(errors).length > 0 && firstErrorRef.current) {
      firstErrorRef.current.focus();
    }
  }, [errors]);

  const onInputChange = (e) => {
    const { name, value } = e.target;
    setEmpleado((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const dataToSend = {
      ...empleado,
      sueldo: parseFloat(empleado.sueldo) || 0
    };

    const validation = validate(empleadoSchema, dataToSend);
    if (!validation.success) {
      setErrors(validation.errors);
      const firstField = Object.keys(validation.errors)[0];
      const el = document.getElementById(firstField);
      if (el) el.focus();
      return;
    }

    try {
      await onSubmit(dataToSend);
    } catch (err) {
      setServerError(err.message || 'Error al guardar empleado');
    }
  };

  const { nombre, departamento, sueldo } = empleado;

  return (
    <div className="page-content animate-in">
      <div className="page-header">
        <Link to="/" className="btn btn-ghost" style={{ marginBottom: 'var(--space-md)' }}>
          <ArrowLeftIcon/>
          Volver al listado
        </Link>
        <h1 className="page-title">{titulo}</h1>
        <p className="page-subtitle">Completa los datos del empleado</p>
      </div>

      <div className="card" style={{ maxWidth: '640px' }}>
        <div className="card-body">
          {serverError && (
            <div className="alert alert-danger" role="alert">{serverError}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="nombre" className="form-label">Nombre completo</label>
              <input
                ref={firstErrorRef}
                type="text"
                className={`form-input ${errors.nombre ? 'is-invalid' : ''}`}
                id="nombre"
                name="nombre"
                value={nombre}
                onChange={onInputChange}
                placeholder="Ej: Juan Pérez"
                aria-required="true"
                aria-invalid={!!errors.nombre}
                aria-describedby={errors.nombre ? 'nombre-error' : undefined}
              />
              {errors.nombre && (
                <div className="form-error" id="nombre-error" role="alert">{errors.nombre}</div>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departamento" className="form-label">Departamento</label>
                <input
                  type="text"
                  className={`form-input ${errors.departamento ? 'is-invalid' : ''}`}
                  id="departamento"
                  name="departamento"
                  value={departamento}
                  onChange={onInputChange}
                  placeholder="Ej: Tecnología"
                  aria-required="true"
                  aria-invalid={!!errors.departamento}
                  aria-describedby={errors.departamento ? 'departamento-error' : undefined}
                />
                {errors.departamento && (
                  <div className="form-error" id="departamento-error" role="alert">{errors.departamento}</div>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="sueldo" className="form-label">Sueldo mensual</label>
                <input
                  type="number"
                  step="any"
                  className={`form-input ${errors.sueldo ? 'is-invalid' : ''}`}
                  id="sueldo"
                  name="sueldo"
                  value={sueldo}
                  onChange={onInputChange}
                  placeholder="Ej: 45000"
                  aria-required="true"
                  aria-invalid={!!errors.sueldo}
                  aria-describedby={errors.sueldo ? 'sueldo-error' : undefined}
                />
                {errors.sueldo && (
                  <div className="form-error" id="sueldo-error" role="alert">{errors.sueldo}</div>
                )}
              </div>
            </div>

            <div style={{
              display: 'flex',
              gap: 'var(--space-md)',
              marginTop: 'var(--space-xl)',
              paddingTop: 'var(--space-lg)',
              borderTop: '1px solid var(--color-border-light)'
            }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isLoading}
                aria-busy={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"/>
                    Guardando...
                  </>
                ) : (
                  <>
                    <SaveIcon/>
                    {textoBoton}
                  </>
                )}
              </button>
              <Link to="/" className="btn btn-secondary">
                Cancelar
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormEmpleado;
