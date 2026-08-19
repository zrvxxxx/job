import { StyleSheet, ScrollView, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import useVacancyQuery from '@/entities/vacancy/model/useVacancyQuery';
import VacancyInfo from '@/widgets/vacancyInfo/ui/VacancyInfo';

export default function VacancyPage() {
  const { data } = useVacancyQuery();

  if (!data || !data?.company) {
    return <Text>dfsjskdfj</Text>;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <VacancyInfo {...data} />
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
