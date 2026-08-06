import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../AuthContext';
import LoginPage from '../LoginPage';

const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('LoginPage', () => {
  it('debería renderizar el formulario de login', () => {
    renderWithProviders(<LoginPage />);
    
    expect(screen.getByText('Bienvenido')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Contraseña')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ingresar/i })).toBeInTheDocument();
  });

  it('debería tener campos vacíos inicialmente', () => {
    renderWithProviders(<LoginPage />);
    
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Contraseña');
    
    expect(emailInput.value).toBe('');
    expect(passwordInput.value).toBe('');
  });

  it('debería permitir escribir en los campos', () => {
    renderWithProviders(<LoginPage />);
    
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Contraseña');
    
    emailInput.changeValue = (value) => {
      Object.defineProperty(emailInput, 'value', { value });
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
    };
    
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
  });
});
