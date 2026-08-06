import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { vi } from 'vitest';
import TablaEmpleados from '../TablaEmpleados';

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('TablaEmpleados', () => {
  const mockOnEliminar = vi.fn();
  const mockOnRetry = vi.fn();

  beforeEach(() => {
    mockOnEliminar.mockClear();
    mockOnRetry.mockClear();
  });

  it('debería mostrar spinner cuando está cargando', () => {
    renderWithRouter(
      <TablaEmpleados
        empleados={[]}
        onEliminar={mockOnEliminar}
        loading={true}
      />
    );

    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('debería mostrar error cuando hay error', () => {
    renderWithRouter(
      <TablaEmpleados
        empleados={[]}
        onEliminar={mockOnEliminar}
        error="Error de carga"
        onRetry={mockOnRetry}
      />
    );

    expect(screen.getByText('Error de carga')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reintentar/i })).toBeInTheDocument();
  });

  it('debería mostrar mensaje cuando no hay empleados', () => {
    renderWithRouter(
      <TablaEmpleados
        empleados={[]}
        onEliminar={mockOnEliminar}
        loading={false}
      />
    );

    expect(screen.getByText('No hay empleados registrados')).toBeInTheDocument();
  });

  it('debería renderizar empleados correctamente', () => {
    const empleados = [
      { idEmpleado: 1, nombre: 'Juan', departamento: 'IT', sueldo: 50000 },
      { idEmpleado: 2, nombre: 'María', departamento: 'RRHH', sueldo: 45000 }
    ];

    renderWithRouter(
      <TablaEmpleados
        empleados={empleados}
        onEliminar={mockOnEliminar}
        loading={false}
      />
    );

    expect(screen.getByText('Juan')).toBeInTheDocument();
    expect(screen.getByText('María')).toBeInTheDocument();
    expect(screen.getByText('IT')).toBeInTheDocument();
    expect(screen.getByText('RRHH')).toBeInTheDocument();
  });

  it('debería tener botones de editar y eliminar', () => {
    const empleados = [
      { idEmpleado: 1, nombre: 'Juan', departamento: 'IT', sueldo: 50000 }
    ];

    renderWithRouter(
      <TablaEmpleados
        empleados={empleados}
        onEliminar={mockOnEliminar}
        loading={false}
      />
    );

    expect(screen.getByText('Editar')).toBeInTheDocument();
    expect(screen.getByText('Eliminar')).toBeInTheDocument();
  });
});
