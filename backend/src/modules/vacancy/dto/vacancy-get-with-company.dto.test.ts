import { describe, expect, it } from 'vitest';

import { getVacancyByIdDto } from './vacancy-get-with-company.dto.js';

describe('getVacancyByIdDto', () => {
  const validData = {
    id: '550e8400-e29b-41d4-a716-446655440000',
  };

  it('Проверка что dto корректно валидирует правильный UUID', () => {
    const result = getVacancyByIdDto(validData);

    expect(result).toEqual(validData);
  });

  it('Проверка что dto выбрасывает ошибку если id не является UUID', () => {
    expect(() =>
      getVacancyByIdDto({
        id: '123',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если id пустой', () => {
    expect(() =>
      getVacancyByIdDto({
        id: '',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если id отсутствует', () => {
    expect(() =>
      getVacancyByIdDto({} as never),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если id равен null', () => {
    expect(() =>
      getVacancyByIdDto({
        id: null,
      } as never),
    ).toThrow();
  });
});