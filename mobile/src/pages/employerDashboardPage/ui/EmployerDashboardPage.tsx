import React from 'react';
import { StyleSheet, ScrollView } from 'react-native';
import {  SafeAreaView } from 'react-native-safe-area-context';

import EmployerCompaniesList from '@/widgets/employerCompaniesList';
import EmployerVacanciesList from '@/widgets/employerVacanciesList';

export default function EmployerDashboardPage() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <EmployerCompaniesList />
        <EmployerVacanciesList />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 16,
  },
});