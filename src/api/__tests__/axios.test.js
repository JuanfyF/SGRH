import api, { setAuthToken, getAuthToken } from '../axios';

describe('API Service', () => {
  beforeEach(() => {
    setAuthToken(null);
  });

  it('debería tener baseURL configurada', () => {
    expect(api.defaults.baseURL).toBeDefined();
  });

  it('debería tener timeout configurado', () => {
    expect(api.defaults.timeout).toBe(10000);
  });

  it('debería configurar token de autenticación', () => {
    const token = 'test-token-123';
    setAuthToken(token);
    expect(getAuthToken()).toBe(token);
    expect(api.defaults.headers.common['Authorization']).toBe(`Bearer ${token}`);
  });

  it('debería limpiar token de autenticación', () => {
    setAuthToken('test-token');
    setAuthToken(null);
    expect(getAuthToken()).toBeNull();
    expect(api.defaults.headers.common['Authorization']).toBeUndefined();
  });
});
