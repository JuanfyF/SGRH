import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useEmpleados from '../hooks/useEmpleados';
import FormEmpleado from '../components/FormEmpleado';
import { useToast } from '../components/Toast';

export default function AgregarEmpleado() {
  const navegacion = useNavigate();
  const { crearEmpleado } = useEmpleados();
  const { success, error: showError } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (empleado) => {
    setIsLoading(true);
    try {
      await crearEmpleado(empleado);
      success('Empleado creado correctamente');
      navegacion('/');
    } catch (err) {
      showError(err.message || 'Error al crear empleado');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormEmpleado
      titulo="Agregar empleado"
      textoBoton="Guardar empleado"
      onSubmit={handleSubmit}
      isLoading={isLoading}
    />
  );
}
