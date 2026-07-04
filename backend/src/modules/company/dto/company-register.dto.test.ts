import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';

import { companyRegisterDto } from './company-register.dto.js';

describe('companyRegisterDto', () => {
  const validData = {
    name: 'OpenAI',
    email: 'company@example.com',
    password: 'Password1!',
  };

  it('должен вернуть валидные данные', () => {
    expect(companyRegisterDto(validData)).toEqual(validData);
  });

  describe('name', () => {
    it('должен выбросить ошибку если имя слишком короткое', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          name: 'A',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если имя слишком длинное', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          name: 'A'.repeat(121),
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если имя содержит цифры', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          name: 'OpenAI123',
        }),
      ).toThrow(ZodError);
    });
  });

  describe('email', () => {
    it('должен выбросить ошибку если email некорректный', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          email: 'invalid-email',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если email слишком длинный', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          email: `${'a'.repeat(254)}@test.com`,
        }),
      ).toThrow(ZodError);
    });
  });

  describe('password', () => {
    it('должен выбросить ошибку если пароль слишком короткий', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          password: 'Pass1!',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если нет заглавной буквы', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          password: 'password1!',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если нет строчной буквы', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          password: 'PASSWORD1!',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если нет цифры', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          password: 'Password!',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если нет спецсимвола', () => {
      expect(() =>
        companyRegisterDto({
          ...validData,
          password: 'Password1',
        }),
      ).toThrow(ZodError);
    });
  });
});