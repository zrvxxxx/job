import z from 'zod';

export const UserRegisterSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Имя должно состоять не менее чем из 1-й буквы')
    .max(70, 'Имя не должно быть длиннее 70-ти символов')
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
});

export type UserRegisterPayload = z.infer<typeof UserRegisterSchema>;

export class UserRegisterDto {
  public name!: string;
  public email!: string;
  public password!: string;

  static create(data: UserRegisterPayload) {
    const result = UserRegisterSchema.parse(data);
    return Object.assign(new UserRegisterDto(), result);
  }
}
