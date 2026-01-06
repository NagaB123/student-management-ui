// AttendanceScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const attendanceData = [
  { id: '1', date: '2024-06-01', status: 'Present', remarks: '' },
  { id: '2', date: '2024-05-31', status: 'Absent', remarks: 'Sick leave' },
  { id: '3', date: '2024-05-30', status: 'Late', remarks: 'Bus delay' },
  { id: '4', date: '2024-05-29', status: 'Present', remarks: '' },
  // Add more records as needed
];

// Status color map
const statusColors = {
  Present: '#4CD964',
  Absent: '#FF3B30',
  Late: '#FFA500',
};

const AttendanceCard = ({ date, status, remarks }) => (
  <View style={styles.card}>
    <View style={[styles.statusCircle, { backgroundColor: statusColors[status] || '#ccc' }]}>
      <Icon
        name={
          status === 'Present' ? 'check-circle-outline' :
          status === 'Absent' ? 'close-circle-outline' :
          'clock-outline'
        }
        size={28}
        color="#fff"
      />
    </View>
    <View style={styles.infoSection}>
      <Text style={styles.date}>{date}</Text>
      <Text style={[styles.status, { color: statusColors[status] || '#222' }]}>{status}</Text>
      {remarks ? <Text style={styles.remarks}>{remarks}</Text> : null}
    </View>
  </View>
);

const AttendanceScreen = () => {
  const [records] = useState(attendanceData);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Attendance</Text> */}
      <FlatList
        data={records}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <AttendanceCard
            date={item.date}
            status={item.status}
            remarks={item.remarks}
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
  date: {
    fontSize: 16,
    color: '#222',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  status: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  remarks: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
});

export default AttendanceScreen;