import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { vi, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';
import tokenStorage from '@/shared/lib/tokenStorage';

import companyAPI from '../api/companyAPI';

import useMyCompaniesQuery from './useMyCompaniesQuery';

vi.mock('../api/companyAPI');
vi.mock('@/shared/lib/tokenStorage');

it('Получает компании пользователя', async () => {
  vi.mocked(tokenStorage.get).mockReturnValue('token');

  vi.mocked(companyAPI.getMy).mockResolvedValue({
    data: [
      {
        id: '1',
        name: 'OpenAI',
      },
    ],
  } as any);

  const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
          {children}
      </QueryClientProvider>
  );

  const { result } = renderHook(() => useMyCompaniesQuery(), {
    wrapper,
  });

  await waitFor(() => {
    expect(result.current.isSuccess).toBe(true);
  });

  expect(companyAPI.getMy).toHaveBeenCalledWith('token');

  expect(result.current.data).toEqual([
    {
      id: '1',
      name: 'OpenAI',
    },
  ]);
});
