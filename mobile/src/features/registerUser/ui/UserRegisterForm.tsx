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
          {errors.email?.message && <Text style={styles.errorText}>{errors.email.message}</Text>}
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
          {errors.name?.message && <Text style={styles.errorText}>{errors.name.message}</Text>}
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
            <Text style={styles.errorText}>{errors.password.message}</Text>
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
            <Text style={styles.errorText}>{errors.confirmPassword.message}</Text>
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
            <Text style={styles.errorText}>{errors.root?.userExist?.message}</Text>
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
