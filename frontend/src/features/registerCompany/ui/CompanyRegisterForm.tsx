import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  type CompanyRegisterForm as CompanyRegisterFormType,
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
  } = useForm<CompanyRegisterFormType>({
    resolver: zodResolver(CompanyRegisterFormSchema),
    defaultValues: {
      name: '',
      description: '',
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
          aria-label="Ввод названия компании"
        />
      </div>
      <div className="company-register-form__description">
        <label htmlFor="company-register-form__description">Описание:</label>
        {errors.description?.message ? (
          <FormInputFieldErrorMessage text={errors.description.message} />
        ) : null}
        <textarea
          {...register('description')}
          id="company-register-form__description"
          aria-label="Ввод описания компании"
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
