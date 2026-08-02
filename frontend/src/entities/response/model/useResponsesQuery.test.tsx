import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';
import tokenStorage from '@/shared/lib/tokenStorage';

import responseAPI from '../api/responseAPI';

import useResponsesQuery from './useResponsesQuery';

vi.mock('@/shared/lib/tokenStorage');
vi.mock('../api/responseAPI');

describe('useResponsesQuery', () => {
  it('Проверка что хук получает первую страницу откликов', async () => {
    vi.mocked(tokenStorage.get).mockReturnValue('token');

    vi.mocked(responseAPI.get).mockResolvedValue({
      data: [
        {
          created_at: '2026-08-02',
          user: {
            name: 'Oleg',
            email: 'oleg@gmail.com',
          },
          company: {
            name: 'OpenAI',
          },
          vacancy: {
            title: 'Frontend Developer',
            location: 'Remote',
          },
        },
      ],
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useResponsesQuery(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(tokenStorage.get).toHaveBeenCalled();

    expect(responseAPI.get).toHaveBeenCalledWith(
      {
        limit: 20,
        offset: 0,
      },
      'token',
    );

    expect(result.current.data?.pages).toEqual([
      [
        {
          created_at: '2026-08-02',
          user: {
            name: 'Oleg',
            email: 'oleg@gmail.com',
          },
          company: {
            name: 'OpenAI',
          },
          vacancy: {
            title: 'Frontend Developer',
            location: 'Remote',
          },
        },
      ],
    ]);
  });
});