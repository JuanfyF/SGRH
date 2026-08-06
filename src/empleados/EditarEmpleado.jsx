import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useEmpleados from '../hooks/useEmpleados';
import FormEmpleado from '../components/FormEmpleado';
import { useToast } from '../components/Toast';

export default function EditarEmpleado() {
  const navegacion = useNavigate();
  const { id } = useParams();
  const { obtenerEmpleado, actualizarEmpleado } = useEmpleados();
  const { success, error: showError } = useToast();

  const [empleado, setEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleSubmit = async (empleadoData) => {
    setIsSubmitting(true);
    try {
      await actualizarEmpleado(id, empleadoData);
      success('Empleado actualizado correctamente');
      navegacion('/');
    } catch (err) {
      showError(err.message || 'Error al actualizar empleado');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-content">
        <div className="loading-container">
          <div className="spinner spinner-lg"/>
          <span className="loading-text">Cargando empleado...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-content">
        <div className="alert alert-danger" role="alert">{error}</div>
      </div>
    );
  }

  return (
    <FormEmpleado
      titulo="Editar empleado"
      textoBoton="Actualizar empleado"
      empleadoInicial={empleado}
      onSubmit={handleSubmit}
      isLoading={isSubmitting}
    />
  );
}
