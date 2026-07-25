import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';

import VacancyInfo from './VacancyInfo';

vi.mock('@/entities/company', () => ({
  default: ({ company }: { company: { name: string } }) => (
    <div data-testid="company-card">{company.name}</div>
  ),
}));

describe('VacancyInfo', () => {
  const props = {
    id: '123',
    title: 'Frontend Developer',
    salary: '$5000',
    location: 'Vilnius',
    description: 'React and TypeScript development',
    createdAt: '2026-07-22',
    company: {
      id: '12345',
      name: 'OpenAI',
      description: 'asjdfasf',
      createdAt: '18:00',
      ownerUserId: '123',
    },
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <VacancyInfo {...props} />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка отображения названия вакансии', () => {
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Frontend Developer',
      }),
    ).toBeInTheDocument();
  });

  it('Проверка отображения информации о вакансии', () => {
    expect(screen.getByText('$5000')).toBeInTheDocument();
    expect(screen.getByText('Vilnius')).toBeInTheDocument();
    expect(screen.getByText('22.07.2026')).toBeInTheDocument();
  });

  it('Проверка отображения описания вакансии', () => {
    expect(screen.getByText('React and TypeScript development')).toBeInTheDocument();
  });

  it('Проверка отображения заголовков секций', () => {
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Описание вакансии',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Компания',
      }),
    ).toBeInTheDocument();
  });

  it('Проверка отображения карточки компании', () => {
    expect(screen.getByTestId('company-card')).toBeInTheDocument();
    expect(screen.getByText('OpenAI')).toBeInTheDocument();
  });
});
