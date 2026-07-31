import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { vi } from 'vitest';

import { queryClient } from '@/app/queryClient';

vi.mock('../model/useDeleteVacancy', () => ({
  default: vi.fn(),
}));

import useDeleteVacancy from '../model/useDeleteVacancy';

import VacancyDeleteButton from './VacancyDeleteButton';

it('Проверка что вызывается удаление вакансии при клике', async () => {
  const onClick = vi.fn();

  vi.mocked(useDeleteVacancy).mockReturnValue({
    onClick,
  });

  render(
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <VacancyDeleteButton />
      </QueryClientProvider>
    </MemoryRouter>,
  );

  await userEvent.click(screen.getByTitle('удаление'));

  expect(onClick).toHaveBeenCalledOnce();
});
