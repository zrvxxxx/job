import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import VacancyCard from './VacancyCard';

describe('VacancyCard', () => {
  const vacancy = {
    id: '12345',
    title: 'frontend',
    salary: '5 рублей',
    location: 'германия',
    company_name: 'google',
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <VacancyCard vacancy={vacancy} />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка что карточка отображает все требуемые от неё данные корректно', () => {
    expect(screen.getByText('Frontend')).toBeVisible();
    expect(screen.getByText('google')).toBeVisible();
    expect(screen.getByText('5 рублей')).toBeVisible();
    expect(screen.getByText('Германия')).toBeVisible();
  });
});
