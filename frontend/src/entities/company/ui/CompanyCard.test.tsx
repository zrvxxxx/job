import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import CompanyCard from './CompanyCard';

describe('CompanyCard', () => {
  const company = {
    id: '12345',
    name: 'Google',
    createdAt: '2026-07-12T10:00:00.000Z',
    description: 'sdfasfasdf',
    ownerUserId: '12345',
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <CompanyCard company={company} />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка что карточка отображает все требуемые от неё данные корректно', () => {
    expect(screen.getByText('Google')).toBeVisible();

    expect(
      screen.getByText(`Создана: ${new Date(company.createdAt).toLocaleDateString('ru-RU')}`),
    ).toBeVisible();

    expect(screen.getByRole('link', { name: 'Подробнее' })).toBeVisible();
  });
});
