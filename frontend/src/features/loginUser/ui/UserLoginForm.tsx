import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  UserLoginFormSchema,
  type UserLoginForm as LoginFormType,
} from '../model/UserLoginFormSchema';
import useUserLogin from '../model/useUserLogin';

import './styles.scss';

const UserLoginForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: zodResolver(UserLoginFormSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const { onSubmit } = useUserLogin(setError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="user-login-form">
      <div className="user-login-form__identifier">
        <label htmlFor="user-login-form__identifier">Эл. почта или имя пользователя:</label>
        {errors.identifier?.message ? (
          <FormInputFieldErrorMessage text={errors.identifier.message} />
        ) : null}
        <input
          {...register('identifier')}
          id="user-login-form__identifier"
          type="text"
          aria-label="Ввод идентификатора"
        />
      </div>
      <div className="user-login-form__password">
        <label htmlFor="user-login-form__password">Пароль:</label>
        {errors.password?.message ? (
          <FormInputFieldErrorMessage text={errors.password.message} />
        ) : null}
        <input
          {...register('password')}
          id="user-login-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div>
        {errors.root?.auth?.message ? (
          <FormInputFieldErrorMessage text={errors.root?.auth.message} />
        ) : null}
        <button className="primary-button user-login-form__button">
          {isSubmitting ? '...вход' : 'войти'}
        </button>
      </div>
    </form>
  );
};

export default UserLoginForm;
