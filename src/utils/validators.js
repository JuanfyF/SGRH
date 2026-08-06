import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Email inválido').min(1, 'Email es requerido'),
  password: z.string().min(6, 'Mínimo 6 caracteres').max(100, 'Máximo 100 caracteres'),
});

export const empleadoSchema = z.object({
  nombre: z.string().min(2, 'Mínimo 2 caracteres').max(100, 'Máximo 100 caracteres'),
  departamento: z.string().min(1, 'Departamento es requerido'),
  sueldo: z.number().positive('Sueldo debe ser positivo').max(1000000, 'Sueldo demasiado alto'),
});

export const validate = (schema, data) => {
  const result = schema.safeParse(data);
  if (result.success) {
    return { success: true, data: result.data, errors: null };
  }
  const errors = result.error.flatten().fieldErrors;
  return { success: false, data: null, errors };
};
