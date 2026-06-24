import { describe, it, expect } from 'vitest';

import { AuthLoginDto } from './auth-login.dto.js';

describe('AuthLoginDto', () => {
  it('Проверка что dto создаётся корректно', () => {
    const authLoginDto = AuthLoginDto.create({
      identifier: 'oleg',
      password: '313afsdfaA!32',
    });

    expect(authLoginDto).toBeInstanceOf(AuthLoginDto);
  });

  it('Проверка что все поля в dto заполняются корректно', () => {
    const registerDataDto = AuthLoginDto.create({
      identifier: 'asdfasdf@gmail.com',
      password: 'aasfd1414aA!',
    });

    expect(registerDataDto.identifier).toBe('asdfasdf@gmail.com');
    expect(registerDataDto.password).toBe('aasfd1414aA!');
  });

  it('Проверка что при вводе неверных данных dto выдаёт ошибку', () => {
    const createAuthLoginDto = () => {
      AuthLoginDto.create({
        identifier: '',
        password: '',
      });
    };

    expect(createAuthLoginDto).toThrow();
  });

  it('Проверка что при попытке ввода слишком длинного идентификатора dto выдаёт ошибку', () => {
    let identifier = '';

    for (let i = 0; i <= 254; i++) {
      identifier += 'a';
    }

    const createUserRegisterDto = () => {
      AuthLoginDto.create({
        identifier,
        password: 'aasfd1414aA!',
      });
    };

    expect(createUserRegisterDto).toThrow();
  });

  it('Проверка что при попытке ввода слишком длинного пароля dto выдаёт ошибку', () => {
    let password = '';

    for (let i = 0; i <= 128; i++) {
      password += 'a';
    }

    const createUserRegisterDto = () => {
      AuthLoginDto.create({
        identifier: 'oleg',
        password,
      });
    };

    expect(createUserRegisterDto).toThrow();
  });
});
