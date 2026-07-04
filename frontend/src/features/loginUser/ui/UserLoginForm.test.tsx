import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import UserLoginForm from './UserLoginForm';

describe('UserLoginForm', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <UserLoginForm />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка что при нажатии на кнопку с пустыми полями форма выдаст ошибки', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button', { name: 'войти' });
    await user.click(button);

    expect(screen.getByText('Введите почту или имя пользователя')).toBeVisible();
    expect(screen.getByText('Введите пароль')).toBeVisible();
  });

  it('Проверка что при нажатии на кнопку с заполненными полями форма отрабоет корректно и не выдаст ошибок', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button', { name: 'войти' });
    await user.click(button);

    const identifierInput = screen.getByRole('textbox', { name: 'Ввод идентификатора' });
    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });

    await user.type(identifierInput, 'oleg');
    await user.type(passwordInput, '123sadfaA!afds');

    expect(screen.queryByText('Введите почту или имя пользователя')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите пароль')).not.toBeInTheDocument();
  });

  it('Проверка что при попытке отправки формы с незаполненным паролем форма выдаст ошибку', async () => {
    const user = userEvent.setup();

    const identifierInput = screen.getByRole('textbox', { name: 'Ввод идентификатора' });
    await user.type(identifierInput, 'oleg');

    const button = screen.getByRole('button', { name: 'войти' });
    await user.click(button);

    expect(screen.queryByText('Введите почту или имя пользователя')).not.toBeInTheDocument();
    expect(screen.getByText('Введите пароль')).toBeVisible();
  });

  it('Проверка что при попытке отправки формы с незаполненным идентификатором форма выдаст ошибку', async () => {
    const user = userEvent.setup();

    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });
    await user.type(passwordInput, '123sadfaA!afds');

    const button = screen.getByRole('button', { name: 'войти' });
    await user.click(button);

    expect(screen.getByText('Введите почту или имя пользователя')).toBeVisible();
    expect(screen.queryByText('Введите пароль')).not.toBeInTheDocument();
  });
});
