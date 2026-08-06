import { useState, useCallback } from 'react';
import api from '../api/axios';
import logger from '../utils/logger';

const MOCK_EMPLEADOS = [
  { idEmpleado: 1, nombre: 'Juan Pérez', departamento: 'IT', sueldo: 50000 },
  { idEmpleado: 2, nombre: 'María García', departamento: 'RRHH', sueldo: 45000 },
  { idEmpleado: 3, nombre: 'Carlos López', departamento: 'Ventas', sueldo: 40000 },
];

const useEmpleados = () => {
  const [empleados, setEmpleados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarEmpleados = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const resultado = await api.get('/empleados');
      setEmpleados(resultado.data);
      logger.log('Empleados cargados:', resultado.data.length);
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED') {
        logger.warn('Backend no disponible, usando datos mock');
        setEmpleados(MOCK_EMPLEADOS);
      } else {
        setError('Error al cargar empleados');
        logger.error('Error al cargar empleados:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const eliminarEmpleado = useCallback(async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este empleado?')) {
      return false;
    }
    try {
      await api.delete(`/empleados/${id}`);
      await cargarEmpleados();
      return true;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED') {
        setEmpleados((prev) => prev.filter((e) => e.idEmpleado !== id));
        return true;
      }
      setError('Error al eliminar empleado');
      logger.error('Error al eliminar empleado:', err);
      return false;
    }
  }, [cargarEmpleados]);

  const crearEmpleado = useCallback(async (empleado) => {
    try {
      await api.post('/empleados', empleado);
      await cargarEmpleados();
      return true;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED') {
        const newId = Math.max(...empleados.map((e) => e.idEmpleado), 0) + 1;
        setEmpleados((prev) => [...prev, { ...empleado, idEmpleado: newId }]);
        return true;
      }
      logger.error('Error al crear empleado:', err);
      throw err;
    }
  }, [cargarEmpleados, empleados]);

  const actualizarEmpleado = useCallback(async (id, empleado) => {
    try {
      await api.put(`/empleados/${id}`, empleado);
      await cargarEmpleados();
      return true;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED') {
        setEmpleados((prev) =>
          prev.map((e) => (e.idEmpleado === Number(id) ? { ...empleado, idEmpleado: Number(id) } : e))
        );
        return true;
      }
      logger.error('Error al actualizar empleado:', err);
      throw err;
    }
  }, [cargarEmpleados]);

  const obtenerEmpleado = useCallback(async (id) => {
    try {
      const resultado = await api.get(`/empleados/${id}`);
      return resultado.data;
    } catch (err) {
      if (err.code === 'ERR_NETWORK' || err.code === 'ECONNABORTED') {
        const emp = MOCK_EMPLEADOS.find((e) => e.idEmpleado === Number(id));
        if (emp) return emp;
        throw new Error('Empleado no encontrado');
      }
      logger.error('Error al obtener empleado:', err);
      throw err;
    }
  }, []);

  return {
    empleados,
    loading,
    error,
    cargarEmpleados,
    eliminarEmpleado,
    crearEmpleado,
    actualizarEmpleado,
    obtenerEmpleado,
  };
};

export default useEmpleados;
