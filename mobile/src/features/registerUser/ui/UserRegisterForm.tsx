import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';

import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import {
  UserRegisterFormSchema,
  type UserRegisterForm as UserRegisterFormType,
} from '../model/UserRegisterFormSchema';
import useUserRegister from '../model/useUserRegister';

import styles from './UserRegisterForm.styles';

const UserRegisterForm = () => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UserRegisterFormType>({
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
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Почта:</Text>
          {errors.email?.message && (
            <FormInputFieldErrorMessage text={errors.email.message} />
          )}
          <Controller
            control={control}
            name="email"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.email && styles.inputError]}
                placeholder="oleg@gmail.com"
                placeholderTextColor={'gray'}
                keyboardType="email-address"
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Имя:</Text>
          {errors.name?.message && (
            <FormInputFieldErrorMessage text={errors.name.message} />
          )}
          <Controller
            control={control}
            name="name"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.name && styles.inputError]}
                placeholder="oleg"
                placeholderTextColor={'gray'}
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Пароль:</Text>
          {errors.password?.message && (
            <FormInputFieldErrorMessage text={errors.password.message} />
          )}
          <Controller
            control={control}
            name="password"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.password && styles.inputError]}
                placeholder="12345678"
                placeholderTextColor={'gray'}
                secureTextEntry={true}
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Подтверждение пароля:</Text>
          {errors.confirmPassword?.message && (
            <FormInputFieldErrorMessage text={errors.confirmPassword.message} />
          )}
          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.confirmPassword && styles.inputError]}
                placeholder="12345678"
                placeholderTextColor={'gray'}
                secureTextEntry={true}
                autoCapitalize="none"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value}
              />
            )}
          />
        </View>

        <View style={styles.buttonContainer}>
          {errors.root?.userExist?.message && (
            <FormInputFieldErrorMessage text={errors.root.userExist.message} />
          )}
          <Pressable style={styles.button} onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
            <Text style={styles.buttonText}>
              {isSubmitting ? '...регистрация' : 'зарегистрироваться'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default UserRegisterForm;
