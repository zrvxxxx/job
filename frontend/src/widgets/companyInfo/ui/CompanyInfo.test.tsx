import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { vi, describe, beforeEach, test, expect } from 'vitest'

import { queryClient } from '@/app/queryClient';

import CompanyInfo from './CompanyInfo';

vi.mock('@/entities/vacancy', () => ({
  default: ({ vacancy }: { vacancy: { title: string } }) => (
    <div>{vacancy.title}</div>
  ),
}));

describe('CompanyInfo', () => {
  const props = {
    name: 'Google',
    description: 'Best company in the world',
    vacancies: [
      {
        id: '1',
        title: 'Frontend Developer',
        salary: 'sdfs',
        location: 'asdf',
        companyName: 'google',
      },
      {
        id: '2',
        title: 'Backend Developer',
        salary: 'sdfs',
        location: 'asdf',
        companyName: 'google',
      },
    ],
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <CompanyInfo {...props} />
        </QueryClientProvider>
      </MemoryRouter>,
    )
  }) 

  test('Проверка что всё рендерится корректно', () => {
    expect(
      screen.getByRole('heading', { name: 'Google' }),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Best company in the world'),
    ).toBeInTheDocument();

    expect(
      screen.queryByRole('heading', { name: 'О компании' }),
    ).toBeInTheDocument();
  });

  test('Проверка что информация о компании выводится корректно', async () => {
    const user = userEvent.setup();

    await user.click(
      screen.getByRole('button', { name: 'Вакансии' }),
    );

    await user.click(
      screen.getByRole('button', { name: 'О компании' }),
    );

    expect(
      screen.getByText('Best company in the world'),
    ).toBeInTheDocument();

    expect(
      screen.queryByText('Frontend Developer'),
    ).not.toBeInTheDocument();

    expect(
      screen.queryByText('Backend Developer'),
    ).not.toBeInTheDocument();
  });

  test('Проверка классов активности на кнопках', () => {
    expect(
      screen.getByRole('button', { name: 'О компании' }),
    ).toHaveClass('company-info__button_active');

    expect(
      screen.getByRole('button', { name: 'Вакансии' }),
    ).not.toHaveClass('company-info__button_active');
  });
});