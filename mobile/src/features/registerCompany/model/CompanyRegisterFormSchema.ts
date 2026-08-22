import z from 'zod';

export const CompanyRegisterFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Название компании должно состоять не менее чем из 2-х букв')
    .max(120, 'Название компании не должно быть длиннее 120-ти символов')
    .regex(/^[a-zA-Zа-яА-ЯёЁ\s-]+$/, 'Имя не должно состоять из цифр или спецсимволов'),
  description: z.string().trim().min(1, 'Введите описание').max(5000, 'Описание слишком длинное'),
});

export type CompanyRegisterForm = z.infer<typeof CompanyRegisterFormSchema>;
