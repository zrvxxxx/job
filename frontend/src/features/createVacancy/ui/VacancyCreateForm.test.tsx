import { QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';

import { queryClient } from '@/app/queryClient';

import VacancyCreateForm from './VacancyCreateForm';

describe('VacancyCreateForm', () => {
  beforeEach(() => {
    render(
      <MemoryRouter>
        <QueryClientProvider client={queryClient}>
          <VacancyCreateForm />
        </QueryClientProvider>
      </MemoryRouter>,
    );
  });

  it('Проверка что при отправке пустой формы отображаются все ошибки', async () => {
    const user = userEvent.setup();

    const button = screen.getByRole('button', {
      name: 'создать вакансию',
    });

    await user.click(button);

    expect(screen.getByText('Введите должность')).toBeVisible();
    expect(screen.getByText('Введите оклад')).toBeVisible();
    expect(screen.getByText('Введите местонахождение')).toBeVisible();
    expect(screen.getByText('Введите описание')).toBeVisible();
  });

  it('Проверка что заполненная форма не отображает ошибки', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод должности' }),
      'Frontend Developer',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод оклада' }),
      '5000',
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'msk',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод местонахождения' }),
      'Berlin',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод описания' }),
      'React developer',
    );

    const button = screen.getByRole('button', {
      name: 'создать вакансию',
    });

    await user.click(button);

    expect(screen.queryByText('Введите должность')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите оклад')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите местонахождение')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument();
  });

  it('Проверка что при незаполненной должности отображается только ошибка должности', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод оклада' }),
      '5000',
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'msk',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод местонахождения' }),
      'Berlin',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод описания' }),
      'React developer',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'создать вакансию',
      }),
    );

    expect(screen.getByText('Введите должность')).toBeVisible();

    expect(screen.queryByText('Введите оклад')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите местонахождение')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument();
  });

  it('Проверка что при незаполненном окладе отображается только ошибка оклада', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод должности' }),
      'Frontend Developer',
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'msk',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод местонахождения' }),
      'Berlin',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод описания' }),
      'React developer',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'создать вакансию',
      }),
    );

    expect(screen.getByText('Введите оклад')).toBeVisible();

    expect(screen.queryByText('Введите должность')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите местонахождение')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument();
  });

  it('Проверка что при незаполненном местонахождении отображается только ошибка местонахождения', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод должности' }),
      'Frontend Developer',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод оклада' }),
      '5000',
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'msk',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод описания' }),
      'React developer',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'создать вакансию',
      }),
    );

    expect(screen.getByText('Введите местонахождение')).toBeVisible();

    expect(screen.queryByText('Введите должность')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите оклад')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите описание')).not.toBeInTheDocument();
  });

  it('Проверка что при незаполненном описании отображается только ошибка описания', async () => {
    const user = userEvent.setup();

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод должности' }),
      'Frontend Developer',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод оклада' }),
      '5000',
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'msk',
    );

    await user.type(
      screen.getByRole('textbox', { name: 'Ввод местонахождения' }),
      'Berlin',
    );

    await user.click(
      screen.getByRole('button', {
        name: 'создать вакансию',
      }),
    );

    expect(screen.getByText('Введите описание')).toBeVisible();

    expect(screen.queryByText('Введите должность')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите оклад')).not.toBeInTheDocument();
    expect(screen.queryByText('Введите местонахождение')).not.toBeInTheDocument();
  });
});