import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import EmployerGetStarted from './EmployerGetStarted';

describe('EmployerGetStarted', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <EmployerGetStarted />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка отображения приветственного заголовка', () => {
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Добро пожаловать!',
      }),
    ).toBeInTheDocument();
  });

  it('Проверка отображения описания', () => {
    expect(
      screen.getByText(/Чтобы начать публиковать вакансии, выполните несколько простых шагов/i),
    ).toBeInTheDocument();
  });

  it('Проверка отображения шагов для работодателя', () => {
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Создайте аккаунт',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Создайте компанию',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Публикуйте вакансии',
      }),
    ).toBeInTheDocument();
  });
});
