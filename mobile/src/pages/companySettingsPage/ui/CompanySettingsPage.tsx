import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import useCompany from '@/entities/company/model/useCompany'; 
import CompanyDeleteButton from '@/features/deleteCompany'; 
import CompanyInfo from '@/widgets/companyInfo';

const CompanySettingsPage = () => {
  const { data } = useCompany(); 

  if (!data) {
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
          <CompanyInfo {...data} />
          <CompanyDeleteButton />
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

export default CompanySettingsPage;
