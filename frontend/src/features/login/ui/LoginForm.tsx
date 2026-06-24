import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/FormInputFieldErrorMessage';

import { LoginFormSchema, type LoginForm as LoginFormType } from '../model/LoginFormSchema';
import useUserLogin from '../model/useUserLogin';
import './styles.scss';

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: zodResolver(LoginFormSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const { onSubmit } = useUserLogin(setError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="login-form">
      <div className="login-form__identifier">
        <label htmlFor="login-form__identifier">Эл. почта или имя пользователя:</label>
        {errors.identifier?.message ? (
          <FormInputFieldErrorMessage text={errors.identifier.message} />
        ) : null}
        <input
          {...register('identifier')}
          id="login-form__identifier"
          type="text"
          aria-label="Ввод идентификатора"
        />
      </div>
      <div className="login-form__password">
        <label htmlFor="login-form__password">Пароль:</label>
        {errors.password?.message ? (
          <FormInputFieldErrorMessage text={errors.password.message} />
        ) : null}
        <input
          {...register('password')}
          id="login-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div>
        {errors.root?.auth?.message ? (
          <FormInputFieldErrorMessage text={errors.root?.auth.message} />
        ) : null}
        <button className="primary-button login-form__button">
          {isSubmitting ? '...вход' : 'войти'}
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
