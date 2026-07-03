import z from 'zod';

export const AuthLoginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Слишком короткий идентификатор')
    .max(254, 'Слишком длинный идентификатор'),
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

export type AuthLoginPayload = z.infer<typeof AuthLoginSchema>;

export class AuthLoginDto {
  public identifier!: string;
  public password!: string;

  static create(data: AuthLoginPayload) {
    const result = AuthLoginSchema.parse(data);
    return Object.assign(new AuthLoginDto(), result);
  }
}
