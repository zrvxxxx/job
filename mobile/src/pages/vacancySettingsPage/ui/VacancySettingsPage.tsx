import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';
import VacancyDeleteButton from '@/features/deleteVacancy';
import VacancyInfo from '@/widgets/vacancyInfo';

const VacancySettingsPage = () => {
  const { data } = useVacancyQuery();

  if (!data || !data?.company) {
    return null;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.main} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.page}>
          <VacancyInfo {...data} />
          <VacancyDeleteButton />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  main: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  page: {
    flex: 1,
    paddingHorizontal: 20, 
    paddingVertical: 16, 
    gap: 24,              
  },
});

export default VacancySettingsPage;
