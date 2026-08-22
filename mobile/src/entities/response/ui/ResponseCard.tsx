import { View, Text, Pressable, Linking } from 'react-native';

import type { ResponseCardProps } from '../model/types';

import styles from './ResponseCard.styles'

export default function ResponseCard(props: ResponseCardProps) {
  const { responseCreatedAt, vacancyTitle, vacancyLocation, companyName, userName, userEmail } = props;

  const formattedDate = new Date(responseCreatedAt).toLocaleDateString('ru-RU');

  const handleEmailPress = () => {
    Linking.openURL(`mailto:${userEmail}`).catch((err) => 
      console.error('Не удалось открыть почту', err)
    );
  };

  return (
    <View style={styles.card}>
      
      <View style={styles.cardHeader}>
        <View style={styles.jobInfo}>
          <Text style={styles.title}>{vacancyTitle}</Text>
          <Text style={styles.textSecondary}>Компания: {companyName}</Text>
          <Text style={styles.textSecondary}>Локация: {vacancyLocation}</Text>
        </View>
        <Text style={styles.date}>{formattedDate}</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.cardBody}>
        <View style={styles.userRow}>
          <Text style={styles.userLabel}>Кандидат: </Text>
          <Text style={styles.userName}>{userName}</Text>
        </View>
        
        <View style={styles.userRow}>
          <Text style={styles.userLabel}>Email: </Text>
          <Pressable 
            onPress={handleEmailPress}
            style={({ pressed }) => [
              styles.emailPressable,
              pressed && { opacity: 0.6 }
            ]}
          >
            <Text style={styles.userEmail}>{userEmail}</Text>
          </Pressable>
        </View>
      </View>

    </View>
  );
}