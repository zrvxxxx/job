import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

import type { Company } from '@/entities/company/model/types';
import useMyCompaniesQuery from '@/entities/company/model/useMyCompaniesQuery';
import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import useCreateVacancy from '../model/useCreateVacancy';
import {
  VacancyCreateFormSchema,
  type VacancyCreateForm as VacancyCreateFormType,
} from '../model/VacancyCreateFormSchema';

import './styles.scss';

const VacancyCreateForm = () => {
  const { data } = useMyCompaniesQuery();

  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VacancyCreateFormType>({
    resolver: zodResolver(VacancyCreateFormSchema),
    defaultValues: {
      title: '',
      salary: '',
      location: '',
      description: '',
      companyId: '',
    },
  });

  const { onSubmit } = useCreateVacancy(setError);

  useEffect(() => {
    if (data && data.length > 0) {
      reset({
        companyId: data[0].id,
      });
    }
  }, [data, reset]);

  const renderMyCompanies = () => {
    return data?.map((company: Company) => {
      return (
        <option key={company.id} value={company.id}>
          {company.name}
        </option>
      );
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} action="" className="vacancy-create-form">
      <div className="vacancy-create-form__job-title">
        <label htmlFor="vacancy-create-form__job-title">Должность:</label>
        {errors.title?.message ? <FormInputFieldErrorMessage text={errors.title.message} /> : null}
        <input
          {...register('title')}
          id="vacancy-create-form__job-title"
          type="text"
          aria-label="Ввод должности"
        />
      </div>
      <div className="vacancy-create-form__salary">
        <label htmlFor="vacancy-create-form__salary">Оклад:</label>
        {errors.salary?.message ? (
          <FormInputFieldErrorMessage text={errors.salary.message} />
        ) : null}
        <input
          {...register('salary')}
          id="vacancy-create-form__salary"
          type="text"
          aria-label="Ввод оклада"
        />
      </div>
      <div className="vacancy-create-form__salary">
        <label htmlFor="vacancy-create-form__select-companies">Ваша компания:</label>
        {errors.companyId?.message ? (
          <FormInputFieldErrorMessage text={errors.companyId.message} />
        ) : null}
        <select {...register('companyId')} id="vacancy-create-form__select-companies">
          {renderMyCompanies()}
        </select>
      </div>
      <div className="vacancy-create-form__location">
        <label htmlFor="vacancy-create-form__location">Местонахождение:</label>
        {errors.location?.message ? (
          <FormInputFieldErrorMessage text={errors.location.message} />
        ) : null}
        <input
          {...register('location')}
          id="vacancy-create-form__location"
          type="text"
          aria-label="Ввод местонахождения"
        />
      </div>
      <div className="vacancy-create-form__description">
        <label htmlFor="vacancy-create-form__description">Описание:</label>
        {errors.description?.message ? (
          <FormInputFieldErrorMessage text={errors.description.message} />
        ) : null}
        <textarea
          {...register('description')}
          id="vacancy-create-form__description"
          aria-label="Ввод описания"
        />
      </div>
      <div>
        {errors.root?.vacancyExist?.message ? (
          <FormInputFieldErrorMessage text={errors.root?.vacancyExist.message} />
        ) : null}
        <button className="primary-button vacancy-create-form__button">
          {isSubmitting ? '...вакансия создаётся' : 'создать вакансию'}
        </button>
      </div>
    </form>
  );
};

export default VacancyCreateForm;
