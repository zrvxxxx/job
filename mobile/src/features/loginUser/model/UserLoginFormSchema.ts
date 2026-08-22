import z from 'zod';

export const UserLoginFormSchema = z.object({
  identifier: z.string().trim().min(1, 'Введите почту или имя пользователя'),
  password: z.string().trim().min(1, 'Введите пароль'),
});

export type UserLoginForm = z.infer<typeof UserLoginFormSchema>;
