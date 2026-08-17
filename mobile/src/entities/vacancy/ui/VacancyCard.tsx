import { Text, View } from 'react-native';

import type { VacancyCardProps } from '../model/types';

import styles from './VacancyCard.styles';

const VacancyCard = ({ vacancy, children }: VacancyCardProps) => {
  const { title, salary, location, companyName } = vacancy;

  return (
    <View style={styles.card} testID="vacancy-card">
      <View style={styles.info}>
        <View style={styles.subinfo}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail" 
            style={styles.title}
          >
            {title}
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail" 
            style={styles.salary}
          >
            {salary}
          </Text>
        </View>
        <View style={styles.subinfo}>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail" 
            style={styles.company}
          >
            {companyName}
          </Text>
          <Text
            numberOfLines={1}
            ellipsizeMode="tail" 
            style={styles.location}
          >
            {location}
          </Text>
        </View>
      </View>

      <View style={styles.controllers}>{children}</View>
    </View>
  );
};

export default VacancyCard;
