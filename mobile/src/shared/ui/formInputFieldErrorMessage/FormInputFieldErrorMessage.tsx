import React from 'react';
import { Text, StyleSheet } from 'react-native';

interface ErrorMessageProps {
  text: string;
}

export default function FormInputFieldErrorMessage({ text }: ErrorMessageProps) {
  return (
    <Text style={styles.errorMessage}>
      {text}
    </Text>
  );
}

const styles = StyleSheet.create({
  errorMessage: {
    color: '#FF3B30',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 4, 
  },
});