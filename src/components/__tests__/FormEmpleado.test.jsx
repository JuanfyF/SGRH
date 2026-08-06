import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { vi } from 'vitest';
import FormEmpleado from '../FormEmpleado';

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  );
};

describe('FormEmpleado', () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('debería renderizar el formulario con título y botón', () => {
    renderWithRouter(
      <FormEmpleado
        titulo="Test Form"
        textoBoton="Guardar"
        onSubmit={mockOnSubmit}
      />
    );

    expect(screen.getByText('Test Form')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /guardar/i })).toBeInTheDocument();
  });

  it('debería renderizar campos del formulario', () => {
    renderWithRouter(
      <FormEmpleado
        titulo="Test"
        textoBoton="Guardar"
        onSubmit={mockOnSubmit}
      />
    );

    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/departamento/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/sueldo mensual/i)).toBeInTheDocument();
  });

  it('debería tener valores iniciales vacíos', () => {
    renderWithRouter(
      <FormEmpleado
        titulo="Test"
        textoBoton="Guardar"
        onSubmit={mockOnSubmit}
      />
    );

    expect(screen.getByLabelText(/nombre completo/i).value).toBe('');
    expect(screen.getByLabelText(/departamento/i).value).toBe('');
    expect(screen.getByLabelText(/sueldo mensual/i).value).toBe('');
  });

  it('debería mostrar datos iniciales cuando se proporcionan', () => {
    const empleadoInicial = {
      nombre: 'Juan',
      departamento: 'IT',
      sueldo: 50000
    };

    renderWithRouter(
      <FormEmpleado
        titulo="Test"
        textoBoton="Guardar"
        onSubmit={mockOnSubmit}
        empleadoInicial={empleadoInicial}
      />
    );

    expect(screen.getByLabelText(/nombre completo/i).value).toBe('Juan');
    expect(screen.getByLabelText(/departamento/i).value).toBe('IT');
    expect(screen.getByLabelText(/sueldo mensual/i).value).toBe('50000');
  });

  it('debería deshabilitar botón cuando isLoading es true', () => {
    renderWithRouter(
      <FormEmpleado
        titulo="Test"
        textoBoton="Guardar"
        onSubmit={mockOnSubmit}
        isLoading={true}
      />
    );

    expect(screen.getByRole('button', { name: /guardando/i })).toBeDisabled();
  });
});
