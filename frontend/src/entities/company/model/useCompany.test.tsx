import { QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { useParams } from 'react-router';
import { describe, expect, it, vi } from 'vitest';

import { queryClient } from '@/app/queryClient';

import companyAPI from '../api/companyAPI';

import useCompany from './useCompany';

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>('react-router');

  return {
    ...actual,
    useParams: vi.fn(),
  };
});

vi.mock('../api/companyAPI');

describe('useCompany', () => {
  it('Проверка что хук получает компанию', async () => {
    vi.mocked(useParams).mockReturnValue({
      id: 'company-id',
    } as any);

    vi.mocked(companyAPI.get).mockResolvedValue({
      data: {
        id: 'company-id',
        name: 'OpenAI',
        description: 'AI company',
      },
    } as any);

    const wrapper = ({ children }: any) => (
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    );

    const { result } = renderHook(() => useCompany(), {
      wrapper,
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(companyAPI.get).toHaveBeenCalledWith('company-id');

    expect(result.current.data).toEqual({
      id: 'company-id',
      name: 'OpenAI',
      description: 'AI company',
    });
  });
});