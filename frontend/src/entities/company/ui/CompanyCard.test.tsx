import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';

import CompanyCard from './CompanyCard';

describe('CompanyCard', () => {
  const company = {
    id: '12345',
    name: 'Google',
    created_at: '2026-07-12T10:00:00.000Z',
    owner_user_id: '12345'
  };

  beforeEach(() => {
    render(<CompanyCard company={company} />);
  });

  it('Проверка что карточка отображает все требуемые от неё данные корректно', () => {
    expect(screen.getByText('Google')).toBeVisible();

    expect(
      screen.getByText(
        `Создана: ${new Date(company.created_at).toLocaleDateString('ru-RU')}`,
      ),
    ).toBeVisible();

    expect(
      screen.getByRole('button', { name: 'Подробнее' }),
    ).toBeVisible();
  });
});