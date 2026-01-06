// ExamScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const examData = [
  { id: '1', subject: 'Mathematics', date: '2024-06-05', time: '09:00 - 11:00', status: 'Completed', marks: 88 },
  { id: '2', subject: 'Science', date: '2024-06-08', time: '09:00 - 11:00', status: 'Scheduled', marks: null },
  { id: '3', subject: 'English', date: '2024-05-30', time: '09:00 - 11:00', status: 'Completed', marks: 74 },
  { id: '4', subject: 'History', date: '2024-06-10', time: '09:00 - 11:00', status: 'Scheduled', marks: null },
  // Add more exams as needed
];

// Status color map
const statusColors = {
  Completed: '#4CD964',
  Scheduled: '#FF9500',
};

const ExamCard = ({ subject, date, time, status, marks }) => (
  <View style={styles.card}>
    <View style={[styles.statusCircle, { backgroundColor: statusColors[status] || '#ccc' }]}>
      <Icon
        name={status === 'Completed' ? 'check-circle-outline' : 'calendar-clock'}
        size={28}
        color="#fff"
      />
    </View>
    <View style={styles.infoSection}>
      <Text style={styles.subject}>{subject}</Text>
      <Text style={styles.date}>{date} | {time}</Text>
      <Text style={[styles.status, { color: statusColors[status] || '#222' }]}>{status}</Text>
      {status === 'Completed' && (
        <Text style={styles.marks}>Marks: <Text style={{ fontWeight: 'bold' }}>{marks}</Text></Text>
      )}
    </View>
  </View>
);

const ExamScreen = () => {
  const [exams] = useState(examData);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Exams</Text> */}
      <FlatList
        data={exams}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <ExamCard
            subject={item.subject}
            date={item.date}
            time={item.time}
            status={item.status}
            marks={item.marks}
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
  statusCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    elevation: 2,
  },
  infoSection: {
    flex: 1,
  },
  subject: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 2,
  },
  date: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  marks: {
    fontSize: 13,
    color: '#4CD964',
    marginTop: 2,
  },
});

export default ExamScreen;