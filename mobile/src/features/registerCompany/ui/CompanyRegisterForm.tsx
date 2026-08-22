import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Controller } from 'react-hook-form';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  type CompanyRegisterForm as CompanyRegisterFormType,
  CompanyRegisterFormSchema,
} from '../model/CompanyRegisterFormSchema';
import useRegisterCompany from '../model/useRegisterCompany';

import styles from './CompanyRegisterForm.styles';

export default function CompanyRegisterForm() {
  const {
    handleSubmit,
    control,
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
    <View style={styles.form}>
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Название компании:</Text>
        {errors.name?.message && <FormInputFieldErrorMessage text={errors.name.message} />}
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              style={styles.input}
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
              placeholder="Введите название компании"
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
              placeholder="Расскажите о вашей компании"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          )}
        />
      </View>

      <View style={styles.btnWrapper}>
        {errors.root?.companyExist?.message && (
          <FormInputFieldErrorMessage text={errors.root.companyExist.message} />
        )}
        <TouchableOpacity
          style={[styles.button, isSubmitting && styles.buttonDisabled]}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          activeOpacity={0.7}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Зарегистрировать компанию</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
