import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import RegisterForm from './RegisterForm';

describe('RegisterForm', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <RegisterForm />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка структуры формы на соответствие ожидаемой', () => {
    expect(screen.getByText('Введите почту:'));
    expect(screen.getByRole('textbox', { name: 'Ввод почты' }));

    expect(screen.getByText('Введите имя:'));
    expect(screen.getByRole('textbox', { name: 'Ввод имени' }));

    expect(screen.getByText('Введите пароль:'));
    expect(screen.getByRole('textbox', { name: 'Ввод пароля' }));

    expect(screen.getByText('Подтвердите пароль:'));
    expect(screen.getByRole('textbox', { name: 'Подтверждение пароля' }));

    expect(screen.getByRole('button')).toHaveTextContent('зарегестрироваться');
  });

  it('Проверка что при нажатии на кнопку с пустыми полями ввода данных форма выдаёт сообщения об ошибках', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button');
    await user.click(button);

    expect(screen.getByText('Почта должна состоять не менее чем из 3-х символов'));
    expect(screen.getByText('Имя должно состоять не менее чем из 1-й буквы'));
    expect(screen.getByText('Пароль должен содержать как минимум 8-мь символов'));
  });

  it('Проверка что при вводе ошибочных комбинаций почты форма сообщает об ошибке', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button');
    await user.click(button);

    const emailInput = screen.getByRole('textbox', { name: 'Ввод почты' });
    await user.type(emailInput, 'asd');
    expect(
      screen.queryByText('Почта должна состоять не менее чем из 3-х символов'),
    ).not.toBeInTheDocument();
    expect(screen.getByText('Некорректная почта')).toBeInTheDocument();

    await user.type(emailInput, '@gmail.com');
    expect(screen.queryByText('Некорректная почта')).not.toBeInTheDocument();
  });

  it('Проверка что после заполнения в поле имени хоть одной буквы сообщение о минимальной длинне строки проподает', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button');
    await user.click(button);

    const nameInput = screen.getByRole('textbox', { name: 'Ввод имени' });
    await user.type(nameInput, 'a');
    expect(
      screen.queryByText('Имя должно состоять не менее чем из 1-й буквы'),
    ).not.toBeInTheDocument();
  });

  it('Проверка что поле пароля выдаёт корректные ошибки при соответствующих неверных введённых данных', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button');
    await user.click(button);

    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });
    await user.type(passwordInput, '12345678');
    expect(
      screen.queryByText('Пароль должен содержать как минимум 8-мь символов'),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('Пароль должен содержать хотя бы одну заглавную (большую) букву'),
    ).toBeInTheDocument();

    await user.type(passwordInput, 'F');
    expect(
      screen.queryByText('Пароль должен содержать хотя бы одну заглавную (большую) букву'),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('Пароль должен содержать хотя бы одну строчную (маленькую) букву'),
    ).toBeInTheDocument();

    await user.type(passwordInput, 'a');
    expect(
      screen.queryByText('Пароль должен содержать хотя бы одну строчную (маленькую) букву'),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(
        'Пароль должен содержать хотя бы один специальный символ (например: !, @, #, $, %, * )',
      ),
    ).toBeInTheDocument();

    await user.type(passwordInput, '!');
    expect(
      screen.queryByText(
        'Пароль должен содержать хотя бы один специальный символ (например: !, @, #, $, %, * )',
      ),
    ).not.toBeInTheDocument();
  });

  it('Проверка что если в поле пароля не ввести ни одной буквы форма выдаст ошибку', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button');
    await user.click(button);

    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });
    await user.type(passwordInput, 'asdfghjkA');
    expect(screen.getByText('Пароль должен содержать хотя бы одну цифру')).toBeInTheDocument();
  });

  it('Проверка что при вводе не похожего пороля в поле подтверждения форма выдаст сообщение о ошибке', async () => {
    const user = userEvent.setup();
    const button = screen.getByRole('button');
    const emailInput = screen.getByRole('textbox', { name: 'Ввод почты' });
    const nameInput = screen.getByRole('textbox', { name: 'Ввод имени' });
    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });
    const confirmPasswordInput = screen.getByRole('textbox', { name: 'Подтверждение пароля' });

    await user.type(emailInput, 'asd@gmail.com');
    await user.type(nameInput, 'oleg');
    await user.type(passwordInput, '12345678Fa!');
    await user.type(confirmPasswordInput, '12345678Fa');
    await user.click(button);

    expect(screen.getByText('Пароли не совпадают')).toBeInTheDocument();

    await user.type(confirmPasswordInput, '!');
    expect(screen.queryByText('Пароли не совпадают')).not.toBeInTheDocument();
  });

  it('Проверка что при вводе корректных данных форма не выдаёт сообщений об ошибках', async () => {
    const user = userEvent.setup();
    const button = screen.getByRole('button');
    const emailInput = screen.getByRole('textbox', { name: 'Ввод почты' });
    const nameInput = screen.getByRole('textbox', { name: 'Ввод имени' });
    const passwordInput = screen.getByRole('textbox', { name: 'Ввод пароля' });
    const confirmPasswordInput = screen.getByRole('textbox', { name: 'Подтверждение пароля' });

    await user.type(emailInput, 'asd@gmail.com');
    await user.type(nameInput, 'oleg');
    await user.type(passwordInput, '12345678Fa!');
    await user.type(confirmPasswordInput, '12345678Fa!');
    await user.click(button);

    expect(
      screen.queryByText('Почта должна состоять не менее чем из 3-х символов'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Имя должно состоять не менее чем из 1-й буквы'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Пароль должен содержать как минимум 8-мь символов'),
    ).not.toBeInTheDocument();
    expect(screen.queryByText('Некорректная почта')).not.toBeInTheDocument();
    expect(
      screen.queryByText('Имя не должно состоять из цифр или спецсимволов'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Пароль должен содержать хотя бы одну заглавную (большую) букву'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Пароль должен содержать хотя бы одну цифру'),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(
        'Пароль должен содержать хотя бы один специальный символ (например: !, @, #, $, %, * )',
      ),
    ).not.toBeInTheDocument();
  });
});
