import { describe, expect, it } from 'vitest';
import { ZodError } from 'zod';

import { companyRegisterDto } from './company-register.dto.js';

describe('companyRegisterDto', () => {
  it('должен вернуть валидные данные', () => {
    const data = {
      name: 'oleg',
      description: 'safasdfsadf',
    };

    expect(companyRegisterDto(data)).toEqual(data);
  });

  describe('name', () => {
    it('должен выбросить ошибку если название слишком короткое', () => {
      expect(() =>
        companyRegisterDto({
          name: 'A',
          description: 'safasdfsadf',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название слишком длинное', () => {
      expect(() =>
        companyRegisterDto({
          name: 'A'.repeat(121),
          description: 'safasdfsadf',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название содержит цифры', () => {
      expect(() =>
        companyRegisterDto({
          name: 'oleg123',
          description: 'safasdfsadf',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если название содержит спецсимволы', () => {
      expect(() =>
        companyRegisterDto({
          name: 'oleg@',
          description: 'safasdfsadf',
        }),
      ).toThrow(ZodError);
    });

    it('должен удалить пробелы по краям', () => {
      expect(
        companyRegisterDto({
          name: '  oleg  ',
          description: 'safasdfsadf',
        }),
      ).toEqual({
        name: 'oleg',
        description: 'safasdfsadf',
      });
    });

    it('должен выбросить ошибку если после удаления пробелов название пустое', () => {
      expect(() =>
        companyRegisterDto({
          name: '   ',
          description: 'safasdfsadf',
        }),
      ).toThrow(ZodError);
    });

    it('должен выбросить ошибку если поле описания пустое', () => {
      expect(() =>
        companyRegisterDto({
          name: 'adfsad',
          description: '',
        }),
      ).toThrow(ZodError);
    });
  });
});
