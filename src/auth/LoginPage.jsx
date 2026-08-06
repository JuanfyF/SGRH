import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { loginSchema, validate } from '../utils/validators';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const emailRef = useRef(null);

  useEffect(() => {
    emailRef.current?.focus();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validation = validate(loginSchema, formData);
    if (!validation.success) {
      setErrors(validation.errors);
      const firstField = Object.keys(validation.errors)[0];
      const el = document.getElementById(firstField);
      if (el) el.focus();
      return;
    }

    setIsSubmitting(true);
    const result = await login(formData.email, formData.password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setServerError(result.message);
    }
  };

  return (
    <div className="login-page">
      <div className="login-visual">
        <div className="login-brand">
          <div className="login-brand-icon" aria-hidden="true">RH</div>
          <h1>Sistema de Gestión<br/>de Recursos Humanos</h1>
          <p>Administra tu equipo de forma segura y eficiente</p>
        </div>
      </div>

      <div className="login-form-container">
        <div className="login-form animate-in">
          <div className="login-form-header">
            <h2 className="login-form-title">Bienvenido</h2>
            <p className="login-form-subtitle">Ingresa tus credenciales para acceder</p>
          </div>

          {serverError && (
            <div className="alert alert-danger" role="alert">{serverError}</div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                ref={emailRef}
                type="email"
                className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                autoComplete="email"
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <div className="form-error" id="email-error" role="alert">{errors.email}</div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Contraseña</label>
              <input
                type="password"
                className={`form-input ${errors.password ? 'is-invalid' : ''}`}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                autoComplete="current-password"
                aria-required="true"
                aria-invalid={!!errors.password}
                aria-describedby={errors.password ? 'password-error' : undefined}
              />
              {errors.password && (
                <div className="form-error" id="password-error" role="alert">{errors.password}</div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-login"
              disabled={isSubmitting}
              aria-busy={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"/>
                  Ingresando...
                </>
              ) : (
                'Ingresar'
              )}
            </button>
          </form>

          <p style={{
            marginTop: 'var(--space-xl)',
            fontSize: '0.8125rem',
            color: 'var(--color-text-muted)',
            textAlign: 'center'
          }}>
            Demo: admin@admin.com / 123456
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
