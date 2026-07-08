import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  UserRegisterFormSchema,
  type UserRegisterForm as RegisterFormType,
} from '../model/UserRegisterFormSchema';
import useUserRegister from '../model/useUserRegister';

import './styles.scss';

const UserRegisterForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(UserRegisterFormSchema),
    defaultValues: {
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { onSubmit } = useUserRegister(setError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="user-register-form">
      <div className="user-register-form__email">
        <label htmlFor="user-register-form__email">Почта:</label>
        {errors.email?.message ? <FormInputFieldErrorMessage text={errors.email.message} /> : null}
        <input
          {...register('email')}
          id="user-register-form__email"
          type="email"
          aria-label="Ввод почты"
        />
      </div>
      <div className="user-register-form__name">
        <label htmlFor="user-register-form__name">Имя:</label>
        {errors.name?.message ? <FormInputFieldErrorMessage text={errors.name.message} /> : null}
        <input
          {...register('name')}
          id="user-register-form__name"
          type="text"
          aria-label="Ввод имени"
        />
      </div>
      <div className="user-register-form__password">
        <label htmlFor="user-register-form__password">Пароль:</label>
        {errors.password?.message ? (
          <FormInputFieldErrorMessage text={errors.password.message} />
        ) : null}
        <input
          {...register('password')}
          id="user-register-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div className="user-register-form__confirm-password">
        <label htmlFor="user-register-form__confirm-password">Подтверждение пароля:</label>
        {errors.confirmPassword?.message ? (
          <FormInputFieldErrorMessage text={errors.confirmPassword.message} />
        ) : null}
        <input
          {...register('confirmPassword')}
          id="user-register-form__confirm-password"
          type="text"
          aria-label="Подтверждение пароля"
        />
      </div>
      <div>
        {errors.root?.userExist?.message ? (
          <FormInputFieldErrorMessage text={errors.root?.userExist.message} />
        ) : null}
        <button className="primary-button user-register-form__button">
          {isSubmitting ? '...регистрация' : 'зарегестрироваться'}
        </button>
      </div>
    </form>
  );
};

export default UserRegisterForm;
