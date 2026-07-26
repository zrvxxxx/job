import { describe, it, expect } from "vitest";

import { responseCreateDto } from "./response-create.dto.js";

describe("responseCreateDto", () => {
  it("Проверка успешной валидации при передаче корректного UUID", () => {
    const validData = { id: "123e4567-e89b-12d3-a456-426614174000" };
    
    const result = responseCreateDto(validData);
    
    expect(result).toEqual(validData);
  });

  it("Проверка генерации ошибки, если строка не соответствует формату UUID", () => {
    const invalidData = { id: "not-a-uuid" };

    expect(() => responseCreateDto(invalidData)).toThrow();
  });

  it("Проверка генерации ошибки при передаче пустого объекта", () => {
    // @ts-ignore
    expect(() => responseCreateDto({})).toThrow();
  });

  it("Проверка генерации ошибки при передаче значения undefined", () => {
    // @ts-ignore
    expect(() => responseCreateDto(undefined)).toThrow();
  });
});