import { describe, expect, it } from 'vitest';

import { responseGetMineDto } from './response-get-mine.dto.js';

describe('responseGetMineDto', () => {
  it('Проверка что dto корректно парсит валидные данные', () => {
    const result = responseGetMineDto({
      limit: '10',
      offset: '5',
    });

    expect(result).toEqual({
      limit: 10,
      offset: 5,
    });
  });

  it('Проверка что dto подставляет значения по умолчанию', () => {
    const result = responseGetMineDto({});

    expect(result).toEqual({
      limit: 20,
      offset: 0,
    });
  });

  it('Проверка что dto выбрасывает ошибку если limit больше 100', () => {
    expect(() =>
      responseGetMineDto({
        limit: '101',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если limit меньше 1', () => {
    expect(() =>
      responseGetMineDto({
        limit: '0',
      }),
    ).toThrow();
  });

  it('Проверка что dto выбрасывает ошибку если offset меньше 0', () => {
    expect(() =>
      responseGetMineDto({
        offset: '-1',
      }),
    ).toThrow();
  });
});
