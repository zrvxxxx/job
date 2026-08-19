import { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import VacancyCard from '@/entities/vacancy';
import MainLink from '@/shared/ui/mainLink';

import type { CompanyInfoProps } from '../model/types';

import styles from './CompanyInfo.styles'

export default function CompanyInfo({ name, description, vacancies }: CompanyInfoProps) {
  const [mode, setMode] = useState<'about' | 'vacancies'>('about');

  const renderVacancies = () => {
    return vacancies?.map((vacancy) => (
      <VacancyCard key={vacancy.id} vacancy={vacancy}>
        <MainLink to={`/vacancy/${vacancy.id}`}>Подробнее</MainLink>
      </VacancyCard>
    ));
  };

  const renderContent = () => {
    if (mode === 'about') {
      return <Text style={styles.description}>{description}</Text>;
    }
    return <View style={styles.vacanciesList}>{renderVacancies()}</View>;
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>{name}</Text>
      </View>

      <View style={styles.navigation}>
        <TouchableOpacity
          onPress={() => setMode('about')}
          style={[styles.navButton, mode === 'about' && styles.navButtonActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.navButtonText, mode === 'about' && styles.navButtonTextActive]}>
            О компании
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setMode('vacancies')}
          style={[styles.navButton, mode === 'vacancies' && styles.navButtonActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.navButtonText, mode === 'vacancies' && styles.navButtonTextActive]}>
            Вакансии ({vacancies?.length || 0})
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.contentTitle}>
          {mode === 'about' ? 'Описание:' : 'Доступные вакансии:'}
        </Text>
        {renderContent()}
      </View>

    </View>
  );
}