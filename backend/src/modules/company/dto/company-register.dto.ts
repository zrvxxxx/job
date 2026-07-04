import z from "zod";

export const CompanyRegisterSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Название компании должно состоять не менее чем из 2-х букв')
        .max(120, 'Название компании не должно быть длиннее 120-ти символов')
        .regex(/^[a-zA-Zа-яА-ЯёЁ\s-]+$/, 'Имя не должно состоять из цифр или спецсимволов'),
    email: z
        .string()
        .trim()
        .min(3, 'Почта должна состоять не менее чем из 3-х символов')
        .max(254, 'Почта не должна быть длиннее 254-х символов')
        .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Некорректная почта'),
    password: z
        .string()
        .trim()
        .min(8, 'Пароль должен содержать как минимум 8-мь символов')
        .max(128, 'Пароль не должен быть длиннее 128-ми символов')
        .regex(/[A-ZА-ЯЁ]/, 'Пароль должен содержать хотя бы одну заглавную (большую) букву')
        .regex(/[a-zа-яё]/, 'Пароль должен содержать хотя бы одну строчную (маленькую) букву')
        .regex(/[0-9]/, 'Пароль должен содержать хотя бы одну цифру')
        .regex(
            /[^A-Za-zА-Яа-яЁё0-9]/,
            'Пароль должен содержать хотя бы один специальный символ (например: !, @, #, $, %, * )',
        ),
})

export type CompanyRegister = z.infer<typeof CompanyRegisterSchema>

export const companyRegisterDto = (registerData: CompanyRegister) => {
    return CompanyRegisterSchema.parse(registerData)
}