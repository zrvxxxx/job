import { View, Text } from 'react-native';

import CompanyCard from '@/entities/company';
import MainLink from '@/shared/ui/mainLink';

import type { VacancyInfoProps } from '../model/types';

import styles from './VacancyInfo.styles'

export default function VacancyInfo(props: VacancyInfoProps) {
  const { title, salary, location, description, createdAt, company } = props;

  const formattedDate = new Date(createdAt).toLocaleDateString('ru-RU');

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.infoGrid}>
        <View style={styles.field}>
          <Text style={styles.label}>Зарплата</Text>
          <Text style={styles.value}>{salary}</Text>
        </View>
        
        <View style={styles.field}>
          <Text style={styles.label}>Локация</Text>
          <Text style={styles.value}>{location}</Text>
        </View>
        
        <View style={styles.field}>
          <Text style={styles.label}>Дата публикации</Text>
          <Text style={styles.value}>{formattedDate}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Описание вакансии</Text>
        <Text style={styles.descriptionText}>{description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Компания</Text>
        <CompanyCard company={company}>
          <MainLink to={`/company/${company.id}`}>Подробнее</MainLink>
        </CompanyCard>
      </View>

    </View>
  );
}