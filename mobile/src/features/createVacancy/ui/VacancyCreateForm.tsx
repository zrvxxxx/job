import { useEffect } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Picker } from '@react-native-picker/picker';

import type { Company } from '@/entities/company/model/types';
import useMyCompaniesQuery from '@/entities/company/model/useMyCompaniesQuery';
import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import useCreateVacancy from '../model/useCreateVacancy';
import {
  VacancyCreateFormSchema,
  type VacancyCreateForm as VacancyCreateFormType,
} from '../model/VacancyCreateFormSchema';

import styles from './VacancyCreateForm.styles'

export default function VacancyCreateForm() {
  const { data } = useMyCompaniesQuery();

  const {
    control,
    handleSubmit,
    setError,
    setValue,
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
    if (data?.length) {
      setValue('companyId', data[0].id);
    }
  }, [data, setValue]);

  return (
    <View style={styles.form}>
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Должность:</Text>

        {errors.title?.message && (
          <FormInputFieldErrorMessage text={errors.title.message} />
        )}

        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Введите должность"
            />
          )}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Оклад:</Text>

        {errors.salary?.message && (
          <FormInputFieldErrorMessage text={errors.salary.message} />
        )}

        <Controller
          control={control}
          name="salary"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Например, 100 000"
              keyboardType="numeric"
            />
          )}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Ваша компания:</Text>

        {errors.companyId?.message && (
          <FormInputFieldErrorMessage text={errors.companyId.message} />
        )}

        <View style={styles.pickerContainer}>
          <Controller
            control={control}
            name="companyId"
            render={({ field: { onChange, value } }) => (
              <Picker
                selectedValue={value}
                onValueChange={onChange}
              >
                {data?.map((company: Company) => (
                  <Picker.Item
                    key={company.id}
                    label={company.name}
                    value={company.id}
                  />
                ))}
              </Picker>
            )}
          />
        </View>
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Местонахождение:</Text>

        {errors.location?.message && (
          <FormInputFieldErrorMessage text={errors.location.message} />
        )}

        <Controller
          control={control}
          name="location"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Город, регион"
            />
          )}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Описание:</Text>

        {errors.description?.message && (
          <FormInputFieldErrorMessage text={errors.description.message} />
        )}

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={[styles.input, styles.textArea]}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Подробное описание вакансии"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          )}
        />
      </View>

      <View style={styles.btnWrapper}>
        {errors.root?.vacancyExist?.message && (
          <FormInputFieldErrorMessage
            text={errors.root.vacancyExist.message}
          />
        )}

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
            isSubmitting && styles.buttonDisabled,
          ]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Создать вакансию</Text>
          )}
        </Pressable>
      </View>
    </View>
  );
}