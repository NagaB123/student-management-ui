// ExploreScreen.js
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const exploreData = [
  {
    id: '1',
    title: 'Academics',
    icon: 'school-outline',
    description: 'World-class curriculum, experienced faculty, and innovative learning methods.',
  },
  {
    id: '2',
    title: 'Sports',
    icon: 'basketball',
    description: 'Excellent facilities for football, basketball, cricket, and athletics.',
  },
  {
    id: '3',
    title: 'Activities',
    icon: 'palette-outline',
    description: 'Art, music, drama, debate, and more—nurturing creativity and expression.',
  },
  {
    id: '4',
    title: 'Infrastructure',
    icon: 'home-city-outline',
    description: 'Modern classrooms, science labs, libraries, and digital resources.',
  },
  {
    id: '5',
    title: 'Safety & Wellbeing',
    icon: 'shield-check',
    description: 'Secure campus, healthcare support, and student counseling.',
  },
  // Add more sections if needed
];

const ExploreCard = ({ title, icon, description, onPress }) => (
  <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
    <View style={styles.iconWrapper}>
      <Icon name={icon} size={32} color="#6C63FF" />
    </View>
    <View style={styles.infoSection}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
    <Icon name="chevron-right" size={24} color="#bbb" />
  </TouchableOpacity>
);

const ExploreScreen = () => (
  <View style={styles.container}>
    <Text style={styles.header}> </Text>
    <ScrollView contentContainerStyle={{ padding: 18 }}>
      {exploreData.map(item => (
        <ExploreCard
          key={item.id}
          title={item.title}
          icon={item.icon}
          description={item.description}
          onPress={() => {
            // Navigate to details screen or show more info
            // e.g., navigation.navigate('ExploreDetail', { section: item })
            alert(`show more info for ${item.title}`);
          }}
        />
      ))}
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    paddingVertical: 20,
    paddingHorizontal: 20,
    color: '#222',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    elevation: 2,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  iconWrapper: {
    marginRight: 18,
    backgroundColor: '#ECECFA',
    borderRadius: 8,
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#555',
  },
});

export default ExploreScreen;