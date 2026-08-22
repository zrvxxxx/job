import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  View,
  Pressable,
  Platform,
} from 'react-native';

import {
  UserLoginFormSchema,
  type UserLoginForm as UserLoginFormType,
} from '@/features/loginUser/model/UserLoginFormSchema';
import useUserLogin from '@/features/loginUser/model/useUserLogin';
import FormInputFieldErrorMessage from '@/shared/ui/formInputFieldErrorMessage';

import styles from './UserLoginForm.styles';

const UserLoginForm = () => {
  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<UserLoginFormType>({
    resolver: zodResolver(UserLoginFormSchema),
    defaultValues: {
      identifier: '',
      password: '',
    },
  });

  const { onSubmit } = useUserLogin(setError);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Почта или имя пользователя:</Text>
          {errors.identifier?.message && (
            <FormInputFieldErrorMessage text={errors.identifier.message} />
          )}
          <Controller
            control={control}
            name="identifier"
            render={({ field: { onBlur, onChange, value } }) => (
              <TextInput
                style={[styles.input, errors.identifier && styles.inputError]}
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

        <View style={styles.buttonContainer}>
          {errors.root?.auth?.message && (
            <FormInputFieldErrorMessage text={errors.root.auth.message} />
          )}
          <Pressable style={styles.button} onPress={handleSubmit(onSubmit)} disabled={isSubmitting}>
            <Text style={styles.buttonText}>{isSubmitting ? '...вход' : 'войти'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default UserLoginForm;
