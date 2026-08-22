import React from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import EmployerResponsesList from '@/widgets/employerResponsesList';

export default function EmployerResponsesPage() {
  return (
    <SafeAreaView style={styles.container}>
      <EmployerResponsesList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});