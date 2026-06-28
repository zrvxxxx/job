import z from 'zod';

export const LoginFormSchema = z.object({
  identifier: z.string().trim().min(1, 'Введите почту или имя пользователя'),
  password: z.string().trim().min(1, 'Введите пароль'),
});

export type LoginForm = z.infer<typeof LoginFormSchema>;
