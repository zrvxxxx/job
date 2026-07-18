import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';

import CompanyRegisterForm from './CompanyRegisterForm';

vi.mock('../model/useRegisterCompany', () => ({
  default: () => ({
    onSubmit: vi.fn(),
  }),
}));

describe('CompanyRegisterForm', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <CompanyRegisterForm />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка что при отправке пустой формы отображается ошибка', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.getByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).toBeVisible();
  });

  it('Проверка что при вводе корректного названия ошибка не отображается', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'Google');

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.queryByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(
        'Название компании не должно быть длиннее 120-ти символов',
      ),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).not.toBeInTheDocument();
  });

  it('Проверка что название из одного символа вызывает ошибку', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'G');

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.getByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).toBeVisible();
  });

  it('Проверка что название длиннее 120 символов вызывает ошибку', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'a'.repeat(121));

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.getByText(
        'Название компании не должно быть длиннее 120-ти символов',
      ),
    ).toBeVisible();
  });

  it('Проверка что название с цифрами вызывает ошибку', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'Google123');

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.getByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).toBeVisible();
  });

  it('Проверка что название со спецсимволами вызывает ошибку', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'Google!!!');

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.getByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).toBeVisible();
  });

  it('Проверка что русское название компании проходит валидацию', async () => {
    const user = userEvent.setup();

    const input = screen.getByRole('textbox', {
      name: 'Ввод названия компании',
    });

    await user.type(input, 'Яндекс');

    const button = screen.getByRole('button', {
      name: 'зарегистрировать компанию',
    });

    await user.click(button);

    expect(
      screen.queryByText(
        'Название компании должно состоять не менее чем из 2-х букв',
      ),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(
        'Название компании не должно быть длиннее 120-ти символов',
      ),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText(
        'Имя не должно состоять из цифр или спецсимволов',
      ),
    ).not.toBeInTheDocument();
  });
});