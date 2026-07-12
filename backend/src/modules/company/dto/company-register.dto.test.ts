import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';

import { companyRegisterDto } from './company-register.dto.js';

describe('companyRegisterDto', () => {
  it('должен вернуть валидные данные', () => {
    const data = {
      name: 'oleg',
    };

    expect(companyRegisterDto(data)).toEqual(data);
  });

  describe('name', () => {
    it('должен выбросить ошибку если название слишком короткое', () => {
      expect(() =>
        companyRegisterDto({
          name: 'A',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название слишком длинное', () => {
      expect(() =>
        companyRegisterDto({
          name: 'A'.repeat(121),
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название содержит цифры', () => {
      expect(() =>
        companyRegisterDto({
          name: 'oleg123',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название содержит спецсимволы', () => {
      expect(() =>
        companyRegisterDto({
          name: 'oleg@',
        }),
      ).toThrow(ZodError);
    });

    it('должен удалить пробелы по краям', () => {
      expect(
        companyRegisterDto({
          name: '  oleg  ',
        }),
      ).toEqual({
        name: 'oleg',
      });
    });

    it('должен выбросить ошибку если после удаления пробелов название пустое', () => {
      expect(() =>
        companyRegisterDto({
          name: '   ',
        }),
      ).toThrow(ZodError);
    });
  });
});
