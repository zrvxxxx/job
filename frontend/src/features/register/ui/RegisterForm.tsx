import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/FormInputFieldErrorMessage';

import {
  RegisterFormSchema,
  type RegisterForm as RegisterFormType,
} from '../model/RegisterFormSchema';
import useUserRegister from '../model/useUserRegister';
import './styles.scss';

const RegisterForm = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      email: '',
      name: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { onSubmit } = useUserRegister(setError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="register-form">
      <div className="register-form__email">
        <label htmlFor="register-form__email">Введите почту:</label>
        {errors.email?.message ? <FormInputFieldErrorMessage text={errors.email.message} /> : null}
        <input
          {...register('email')}
          id="register-form__email"
          type="email"
          aria-label="Ввод почты"
        />
      </div>
      <div className="register-form__name">
        <label htmlFor="register-form__name">Введите имя:</label>
        {errors.name?.message ? <FormInputFieldErrorMessage text={errors.name.message} /> : null}
        <input {...register('name')} id="register-form__name" type="text" aria-label="Ввод имени" />
      </div>
      <div className="register-form__password">
        <label htmlFor="register-form__password">Введите пароль:</label>
        {errors.password?.message ? (
          <FormInputFieldErrorMessage text={errors.password.message} />
        ) : null}
        <input
          {...register('password')}
          id="register-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div className="register-form__confirm-password">
        <label htmlFor="register-form__confirm-password">Подтвердите пароль:</label>
        {errors.confirmPassword?.message ? (
          <FormInputFieldErrorMessage text={errors.confirmPassword.message} />
        ) : null}
        <input
          {...register('confirmPassword')}
          id="register-form__confirm-password"
          type="text"
          aria-label="Подтверждение пароля"
        />
      </div>
      <div>
        {errors.root?.userExist?.message ? (
            <FormInputFieldErrorMessage text={errors.root?.userExist.message} />
        ) : null}
        <button className="primary-button register-form__button">
            {isSubmitting ? '...регистрация' : 'зарегестрироваться'}
        </button>
      </div>
    </form>
  );
};

export default RegisterForm;
