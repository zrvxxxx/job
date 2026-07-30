import { QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe } from "vitest";

vi.mock('@/entities/vacancy/model/useVacancyQuery', () => ({
  default: vi.fn()
}))

import { queryClient } from "@/app/queryClient";
import useVacancyQuery from "@/entities/vacancy/model/useVacancyQuery";

import VacancySettingsPage from "./VacancySettingsPage";

vi.mock('@/widgets/vacancyInfo', () => ({
  default: () => <div data-testid="vacancy-info">Vacancy Info</div>,
}));

vi.mock('@/features/deleteVacancy', () => ({
  default: () => <button data-testid="delete-button">Delete</button>,
}));

describe('VacancySettingsPage', () => {
  it('Проверка что страница не рендерится при отсутствии вакансии', () => {
    vi.mocked(useVacancyQuery).mockReturnValue({
      data: undefined,
    } as any);
  
    const { container } = render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <VacancySettingsPage />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  
    expect(container.firstChild).toBeNull();
  });
  
  it('Проверка что отображается информация о вакансии и кнопка удаления', async () => {
    vi.mocked(useVacancyQuery).mockReturnValue({
      data: {
        id: '1',
        title: 'Frontend',
        company: {
          id: '1',
          name: 'OpenAI',
        },
      },
    } as any);
  
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <VacancySettingsPage />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  
    expect(await screen.findByTestId('vacancy-info')).toBeInTheDocument();
    expect(await screen.findByTestId('delete-button')).toBeInTheDocument();
  });
})