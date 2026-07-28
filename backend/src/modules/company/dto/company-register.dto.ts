import z from 'zod';

export const CompanyRegisterSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Название компании должно состоять не менее чем из 2-х букв')
    .max(120, 'Название компании не должно быть длиннее 120-ти символов')
    .regex(/^[a-zA-Zа-яА-ЯёЁ\s-]+$/, 'Имя не должно состоять из цифр или спецсимволов'),
  description: z
    .string()
    .trim()
    .min(1, 'Описание слишком короткое')
    .max(5000, 'Описание слишком длинное'),
});

export type CompanyRegister = z.infer<typeof CompanyRegisterSchema>;

export const companyRegisterDto = (registerData: unknown): CompanyRegister => {
  return CompanyRegisterSchema.parse(registerData);
};
