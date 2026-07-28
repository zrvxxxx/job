import { z } from 'zod';

export const VacancyCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'Название вакансии обязательно')
    .max(255, 'Название вакансии слишком длинное'),
  salary: z
    .string()
    .trim()
    .min(3, 'Зарплата должна содержать минимум 3 символа')
    .max(255, 'Зарплата слишком длинная'),
  location: z.string().trim().min(1, 'Локация обязательна').max(255, 'Локация слишком длинная'),
  description: z
    .string()
    .trim()
    .min(1, 'Описание обязательно')
    .max(5000, 'Описание слишком длинное'),
  companyId: z.uuid('Некорректный ID компании'),
});

export type CreateVacancy = z.infer<typeof VacancyCreateSchema>;

export const VacancyCreateDto = (createVacancyData: CreateVacancy) => {
  return VacancyCreateSchema.parse(createVacancyData);
};
