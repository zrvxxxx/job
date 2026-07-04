import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  type CompanyRegisterForm,
  CompanyRegisterFormSchema,
} from '../model/CompanyRegisterFormSchema';
import useRegisterCompany from '../model/useRegisterCompany';

import './styles.scss';

const CompanyRegisterForm = () => {
  const {
    handleSubmit,
    register,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CompanyRegisterForm>({
    resolver: zodResolver(CompanyRegisterFormSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const { onSubmit } = useRegisterCompany(setError);

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="company-register-form">
      <div className="company-register-form__name">
        <label htmlFor="company-register-form__name">Название компании:</label>
        {errors.name?.message ? <FormInputFieldErrorMessage text={errors.name.message} /> : null}
        <input
          {...register('name')}
          id="company-register-form__name"
          type="text"
          aria-label="Ввод имени"
        />
      </div>
      <div className="company-register-form__email">
        <label htmlFor="company-register-form__email">Почта:</label>
        {errors.email?.message ? <FormInputFieldErrorMessage text={errors.email.message} /> : null}
        <input
          {...register('email')}
          id="company-register-form__email"
          type="email"
          aria-label="Ввод почты"
        />
      </div>
      <div className="company-register-form__password">
        <label htmlFor="company-register-form__password">Пароль:</label>
        {errors.password?.message ? (
          <FormInputFieldErrorMessage text={errors.password.message} />
        ) : null}
        <input
          {...register('password')}
          id="company-register-form__password"
          type="text"
          aria-label="Ввод пароля"
        />
      </div>
      <div className="company-register-form__confirm-password">
        <label htmlFor="company-register-form__confirm-password">Подтверждение пароля:</label>
        {errors.confirmPassword?.message ? (
          <FormInputFieldErrorMessage text={errors.confirmPassword.message} />
        ) : null}
        <input
          {...register('confirmPassword')}
          id="company-register-form__confirm-password"
          type="text"
          aria-label="Подтверждение пароля"
        />
      </div>
      <div>
        {errors.root?.companyExist?.message ? (
          <FormInputFieldErrorMessage text={errors.root?.companyExist.message} />
        ) : null}
        <button className="primary-button company-register-form__button">
          {isSubmitting ? '...регистрация' : 'зарегистрировать компанию'}
        </button>
      </div>
    </form>
  );
};

export default CompanyRegisterForm;
