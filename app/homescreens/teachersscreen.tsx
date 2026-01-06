// TeachersScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const teachersData = [
  {
    id: '1',
    name: 'Ms. Gupta',
    subject: 'Mathematics',
    email: 'gupta.math@school.com',
  },
  {
    id: '2',
    name: 'Mr. Singh',
    subject: 'Science',
    email: 'singh.science@school.com',
  },
  {
    id: '3',
    name: 'Mrs. Sharma',
    subject: 'English',
    email: 'sharma.eng@school.com',
  },
  {
    id: '4',
    name: 'Mr. Patel',
    subject: 'History',
    email: 'patel.hist@school.com',
  },
  // Add more teachers as needed
];

const TeacherCard = ({ name, subject, email, onContact }) => (
  <View style={styles.card}>
    <View style={styles.avatarSection}>
      <Icon name="account-tie" size={42} color="#6C63FF" />
    </View>
    <View style={styles.infoSection}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.subject}>{subject}</Text>
      <Text style={styles.email}>{email}</Text>
    </View>
    <TouchableOpacity style={styles.contactBtn} onPress={onContact}>
      <Icon name="email-outline" size={22} color="#fff" />
    </TouchableOpacity>
  </View>
);

const TeachersScreen = () => {
  const [teachers] = useState(teachersData);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Teachers</Text> */}
      <FlatList
        data={teachers}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <TeacherCard
            name={item.name}
            subject={item.subject}
            email={item.email}
            onContact={() => {
              // Handle contact (e.g., open mail app)
              // For demo, just show an alert:
              alert(`Contact ${item.name} at ${item.email}`);
            }}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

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
    elevation: 3,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  avatarSection: {
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoSection: {
    flex: 1,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 2,
  },
  subject: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  email: {
    fontSize: 13,
    color: '#888',
    marginBottom: 2,
  },
  contactBtn: {
    backgroundColor: '#6C63FF',
    borderRadius: 10,
    padding: 9,
    marginLeft: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default TeachersScreen;