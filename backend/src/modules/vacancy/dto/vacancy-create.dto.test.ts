import { describe, expect, it } from 'vitest';

import { VacancyCreateDto } from './vacancy-create.dto.js';

describe('VacancyCreateDto', () => {
  const validData = {
    title: 'Frontend Developer',
    salary: '3000$',
    location: 'Riga',
    description: 'React developer needed',
    companyId: '550e8400-e29b-41d4-a716-446655440000',
  };

  it('Проверка что dto корректно валидирует правильные данные', () => {
    const result = VacancyCreateDto(validData);

    expect(result).toEqual(validData);
  });

  it('Проверка что dto обрезает пробелы по краям строк', () => {
    const result = VacancyCreateDto({
      ...validData,
      title: ' Frontend Developer ',
      salary: ' 3000$ ',
      location: ' Riga ',
      description: ' React developer needed ',
    });

    expect(result).toEqual({
      ...validData,
    });
  });

  it('Проверка что dto выбрасывает ошибку если title пустой', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        title: '',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если salary короче 3 символов', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        salary: '12',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если location пустой', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        location: '',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если description пустой', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        description: '',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если companyId не является UUID', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        companyId: '123',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если title длиннее 255 символов', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        title: 'a'.repeat(256),
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если salary длиннее 255 символов', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        salary: 'a'.repeat(256),
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если location длиннее 255 символов', () => {
    expect(() =>
      VacancyCreateDto({
        ...validData,
        location: 'a'.repeat(256),
      }),
    ).toThrow();
  });
});
