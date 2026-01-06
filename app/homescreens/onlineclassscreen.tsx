// OnlineClassScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const classData = [
  {
    id: '1',
    subject: 'Mathematics',
    teacher: 'Ms. Gupta',
    time: '09:00 - 10:00 AM',
    icon: 'math-compass',
  },
  {
    id: '2',
    subject: 'Science',
    teacher: 'Mr. Singh',
    time: '10:15 - 11:15 AM',
    icon: 'flask-outline',
  },
  {
    id: '3',
    subject: 'English',
    teacher: 'Mrs. Sharma',
    time: '11:30 - 12:30 PM',
    icon: 'book-open-variant',
  },
  // Add more classes as needed
];

const ClassCard = ({ subject, teacher, time, icon, onJoin }) => (
  <View style={styles.card}>
    <View style={styles.iconSection}>
      <Icon name={icon} size={32} color="#6C63FF" />
    </View>
    <View style={styles.infoSection}>
      <Text style={styles.subject}>{subject}</Text>
      <Text style={styles.teacher}>{teacher}</Text>
      <Text style={styles.time}>{time}</Text>
    </View>
    <TouchableOpacity style={styles.joinBtn} onPress={onJoin}>
      <Text style={styles.joinText}>Join</Text>
    </TouchableOpacity>
  </View>
);

const OnlineClassScreen = () => {
  const [classes] = useState(classData);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Online Classes</Text> */}
      <FlatList
        data={classes}
        keyExtractor={item => item.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <ClassCard
            subject={item.subject}
            teacher={item.teacher}
            time={item.time}
            icon={item.icon}
            onJoin={() => {
              // Handle join class logic here
              // e.g. navigation or open external link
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
  iconSection: {
    marginRight: 16,
    justifyContent: 'center',
    alignItems: 'center',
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
  teacher: {
    fontSize: 14,
    color: '#555',
    marginBottom: 2,
  },
  time: {
    fontSize: 13,
    color: '#888',
    marginBottom: 2,
  },
  joinBtn: {
    backgroundColor: '#6C63FF',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 18,
    marginLeft: 10,
  },
  joinText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
    letterSpacing: 0.5,
  },
});

export default OnlineClassScreen;