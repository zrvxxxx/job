import { View, Text } from 'react-native';

import type { Company } from '../model/types';

import styles from './CompanyCard.styles'

interface CompanyCardProps {
  company: Company;
  children?: React.ReactNode;
}

export default function CompanyCard({ company, children }: CompanyCardProps) {
  const { name, createdAt } = company;

  const formattedDate = new Date(createdAt).toLocaleDateString('ru-RU');

  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.title}>{name}</Text>
        <Text style={styles.date}>Создана: {formattedDate}</Text>
      </View>
      
      {children && <View style={styles.actions}>{children}</View>}
    </View>
  );
}
