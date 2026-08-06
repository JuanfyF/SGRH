import { loginSchema, empleadoSchema, validate } from '../validators';

describe('Validators', () => {
  describe('loginSchema', () => {
    it('debería validar email y password correctos', () => {
      const data = { email: 'test@example.com', password: '123456' };
      const result = validate(loginSchema, data);
      expect(result.success).toBe(true);
      expect(result.data).toEqual(data);
    });

    it('debería rechazar email inválido', () => {
      const data = { email: 'invalido', password: '123456' };
      const result = validate(loginSchema, data);
      expect(result.success).toBe(false);
      expect(result.errors.email).toBeDefined();
    });

    it('debería rechazar password menor a 6 caracteres', () => {
      const data = { email: 'test@example.com', password: '12345' };
      const result = validate(loginSchema, data);
      expect(result.success).toBe(false);
      expect(result.errors.password).toBeDefined();
    });

    it('debería requerir email', () => {
      const data = { password: '123456' };
      const result = validate(loginSchema, data);
      expect(result.success).toBe(false);
    });
  });

  describe('empleadoSchema', () => {
    it('debería validar empleado correcto', () => {
      const data = { nombre: 'Juan', departamento: 'IT', sueldo: 50000 };
      const result = validate(empleadoSchema, data);
      expect(result.success).toBe(true);
    });

    it('debería rechazar nombre menor a 2 caracteres', () => {
      const data = { nombre: 'A', departamento: 'IT', sueldo: 50000 };
      const result = validate(empleadoSchema, data);
      expect(result.success).toBe(false);
      expect(result.errors.nombre).toBeDefined();
    });

    it('debería rechazar sueldo negativo', () => {
      const data = { nombre: 'Juan', departamento: 'IT', sueldo: -1000 };
      const result = validate(empleadoSchema, data);
      expect(result.success).toBe(false);
      expect(result.errors.sueldo).toBeDefined();
    });

    it('debería requerir departamento', () => {
      const data = { nombre: 'Juan', sueldo: 50000 };
      const result = validate(empleadoSchema, data);
      expect(result.success).toBe(false);
    });
  });
});
