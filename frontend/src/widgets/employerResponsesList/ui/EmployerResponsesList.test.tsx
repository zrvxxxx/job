import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { vi, describe, it, expect } from 'vitest';

import { queryClient } from '@/app/queryClient';
import useResponsesQuery from '@/entities/response/model/useResponsesQuery';

import EmployerResponsesList from './EmployerResponsesList';

vi.mock('@/shared/lib/tokenStorage', () => ({
  default: {
    get: vi.fn(() => 'token'),
  },
}));

vi.mock('@/entities/response/model/useResponsesQuery', () => ({
  default: vi.fn(),
}));

vi.mock('@/entities/response', () => ({
  default: (props: any) => (
    <div data-testid="response-card">
      <span>{props.vacancyTitle}</span>
      <span>{props.companyName}</span>
      <span>{props.userName}</span>
      <span>{props.userEmail}</span>
    </div>
  ),
}));

describe('EmployerResponsesList', () => {
  it('Проверка что отображается список откликов', async () => {
    vi.mocked(useResponsesQuery).mockReturnValue({
      data: {
        pages: [
          [
            {
              created_at: '2026-01-01',
              vacancy: {
                title: 'Frontend Developer',
                location: 'Stockholm',
              },
              company: {
                name: 'OpenAI',
              },
              user: {
                name: 'Oleg',
                email: 'oleg@gmail.com',
              },
            },
          ],
        ],
      },
      fetchNextPage: vi.fn(),
      hasNextPage: false,
    } as any);

    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <EmployerResponsesList />
        </QueryClientProvider>
      </MemoryRouter>,
    );

    expect(screen.getByText('Отклики кандидатов')).toBeInTheDocument();

    expect(await screen.findByText('Frontend Developer')).toBeInTheDocument();
    expect(await screen.findByText('OpenAI')).toBeInTheDocument();
    expect(await screen.findByText('Oleg')).toBeInTheDocument();
    expect(await screen.findByText('oleg@gmail.com')).toBeInTheDocument();

    expect(screen.getAllByTestId('response-card')).toHaveLength(1);
  });

  it('Проверка что отображаются все отклики из всех страниц', async () => {
    vi.mocked(useResponsesQuery).mockReturnValue({
      data: {
        pages: [
          [
            {
              created_at: '2026-01-01',
              vacancy: {
                title: 'Frontend',
                location: 'Stockholm',
              },
              company: {
                name: 'Company 1',
              },
              user: {
                name: 'User 1',
                email: 'user1@gmail.com',
              },
            },
          ],
          [
            {
              created_at: '2026-01-02',
              vacancy: {
                title: 'Backend',
                location: 'Berlin',
              },
              company: {
                name: 'Company 2',
              },
              user: {
                name: 'User 2',
                email: 'user2@gmail.com',
              },
            },
          ],
        ],
      },
      fetchNextPage: vi.fn(),
      hasNextPage: false,
    } as any);

    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <EmployerResponsesList />
        </QueryClientProvider>
      </MemoryRouter>,
    );

    expect(screen.getAllByTestId('response-card')).toHaveLength(2);
  });

  it('Проверка что компонент ничего не рендерит при отсутствии данных', () => {
    vi.mocked(useResponsesQuery).mockReturnValue({
      data: undefined,
      fetchNextPage: vi.fn(),
      hasNextPage: false,
    } as any);

    const { container } = render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <EmployerResponsesList />
        </QueryClientProvider>
      </MemoryRouter>,
    );

    expect(container.firstChild).toBeNull();
  });
});
