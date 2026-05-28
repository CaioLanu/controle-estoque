import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import {
  createProductSchema,
  loginSchema,
  registerSchema
} from '@/schemas';

/**
 * Test Suite: Zod Schemas
 *
 * Testa todas as validações dos schemas
 * Rodar: npm run test
 */

describe('Zod Schemas', () => {
  describe('createProductSchema', () => {
    it('deve validar produto válido', () => {
      const product = {
        nome: 'Produto Teste',
        codigo: 'PROD001',
        precoInicial: 100,
        precoFinal: 120,
        estoque: 50,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(true);
    });

    it('deve rejeitar nome com menos de 3 caracteres', () => {
      const product = {
        nome: 'Pr',
        codigo: 'PROD001',
        precoInicial: 100,
        precoFinal: 120,
        estoque: 50,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.errors.some(e => e.path.includes('nome'))).toBe(true);
      }
    });

    it('deve rejeitar código não alfanumérico', () => {
      const product = {
        nome: 'Produto Teste',
        codigo: 'PROD-@#$',
        precoInicial: 100,
        precoFinal: 120,
        estoque: 50,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar precoInicial negativo', () => {
      const product = {
        nome: 'Produto Teste',
        codigo: 'PROD001',
        precoInicial: -100,
        precoFinal: 120,
        estoque: 50,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar precoFinal menor que precoInicial', () => {
      const product = {
        nome: 'Produto Teste',
        codigo: 'PROD001',
        precoInicial: 100,
        precoFinal: 80,
        estoque: 50,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.errors.some(e => e.path.includes('precoFinal'))).toBe(true);
      }
    });

    it('deve rejeitar estoque negativo', () => {
      const product = {
        nome: 'Produto Teste',
        codigo: 'PROD001',
        precoInicial: 100,
        precoFinal: 120,
        estoque: -5,
      };

      const result = createProductSchema.safeParse(product);

      expect(result.success).toBe(false);
    });
  });

  describe('loginSchema', () => {
    it('deve validar login com email e senha válidos', () => {
      const login = {
        email: 'user@example.com',
        password: 'password123',
      };

      const result = loginSchema.safeParse(login);

      expect(result.success).toBe(true);
    });

    it('deve rejeitar email inválido', () => {
      const login = {
        email: 'email-invalido',
        password: 'password123',
      };

      const result = loginSchema.safeParse(login);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar email vazio', () => {
      const login = {
        email: '',
        password: 'password123',
      };

      const result = loginSchema.safeParse(login);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar senha vazia', () => {
      const login = {
        email: 'user@example.com',
        password: '',
      };

      const result = loginSchema.safeParse(login);

      expect(result.success).toBe(false);
    });
  });

  describe('registerSchema', () => {
    it('deve validar registro com dados válidos', () => {
      const register = {
        name: 'User Name',
        email: 'user@example.com',
        password: 'Password1!',
        confirmPassword: 'Password1!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(true);
    });

    it('deve rejeitar nome com menos de 3 caracteres', () => {
      const register = {
        name: 'Jo',
        email: 'user@example.com',
        password: 'Password1!',
        confirmPassword: 'Password1!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar email inválido', () => {
      const register = {
        name: 'User Name',
        email: 'email-invalido',
        password: 'Password1!',
        confirmPassword: 'Password1!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar senha com menos de 8 caracteres', () => {
      const register = {
        name: 'User Name',
        email: 'user@example.com',
        password: 'Pass1',
        confirmPassword: 'Pass1',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar senha sem letra maiúscula', () => {
      const register = {
        name: 'User Name',
        email: 'user@example.com',
        password: 'password1!',
        confirmPassword: 'password1!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar senha sem número', () => {
      const register = {
        name: 'User Name',
        email: 'user@example.com',
        password: 'Password!',
        confirmPassword: 'Password!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });

    it('deve rejeitar confirmação de senha diferente', () => {
      const register = {
        name: 'User Name',
        email: 'user@example.com',
        password: 'Password1!',
        confirmPassword: 'Password2!',
      };

      const result = registerSchema.safeParse(register);

      expect(result.success).toBe(false);
    });
  });
});
