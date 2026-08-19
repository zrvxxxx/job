import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import useCompany from '@/entities/company/model/useCompany';
import CompanyInfo from '@/widgets/companyInfo'; 

export default function CompanyPage() {
  const { data } = useCompany();

  if (!data) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.pageWrapper}>
          <CompanyInfo {...data} />
        </View>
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
  pageWrapper: {
    flex: 1,
  },
});