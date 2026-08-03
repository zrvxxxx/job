import z from 'zod';

export const AuthLoginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Неверный логин или пароль')
    .max(254, 'Неверный логин или пароль'),
  password: z
    .string()
    .trim()
    .min(8, 'Неверный логин или пароль')
    .max(128, 'Неверный логин или пароль')
    .regex(/[A-ZА-ЯЁ]/, 'Неверный логин или пароль')
    .regex(/[a-zа-яё]/, 'Неверный логин или пароль')
    .regex(/[0-9]/, 'Неверный логин или пароль')
    .regex(
      /[^A-Za-zА-Яа-яЁё0-9]/,
      'Неверный логин или пароль',
    ),
});

export type AuthLoginPayload = z.infer<typeof AuthLoginSchema>;

export class AuthLoginDto {
  public identifier!: string;
  public password!: string;

  static create(data: AuthLoginPayload) {
    const result = AuthLoginSchema.parse(data);
    return Object.assign(new AuthLoginDto(), result);
  }
}
