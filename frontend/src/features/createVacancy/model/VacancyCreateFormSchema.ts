import { z } from 'zod';

export const VacancyCreateFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Введите должность')
    .max(255, 'Должность не должна превышать 255 символов'),
  salary: z
    .string()
    .trim()
    .min(1, 'Введите оклад')
    .max(255, 'Оклад не должен превышать 255 символов'),
  companyId: z
    .string()
    .trim()
    .min(1, 'Выберите компанию'),
  location: z
    .string()
    .trim()
    .min(1, 'Введите местонахождение')
    .max(255, 'Местонахождение не должно превышать 255 символов'),
  description: z
    .string()
    .trim()
    .min(1, 'Введите описание')
    .max(5000, 'Описание слишком длинное'),
});

export type VacancyCreateForm = z.infer<typeof VacancyCreateFormSchema>;