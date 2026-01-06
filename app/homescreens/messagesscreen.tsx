// MessagesScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const messagesData = [
  {
    id: '1',
    sender: 'Alice Johnson',
    message: 'Hi, did you check the assignment?',
    time: '09:30',
    unread: true,
  },
  {
    id: '2',
    sender: 'Bob Smith',
    message: 'Don’t forget the PTM tomorrow.',
    time: '08:15',
    unread: false,
  },
  {
    id: '3',
    sender: 'Class Teacher',
    message: 'Your attendance is updated.',
    time: 'Yesterday',
    unread: true,
  },
  // Add more messages as needed
];

const MessageItem = ({ sender, message, time, unread, onPress }) => (
  <TouchableOpacity style={styles.item} onPress={onPress} activeOpacity={0.7}>
    <View style={styles.avatar}>
      <Icon name="account-circle" size={42} color="#6C63FF" />
    </View>
    <View style={styles.content}>
      <Text style={styles.sender}>{sender}</Text>
      <Text style={styles.message} numberOfLines={1}>{message}</Text>
    </View>
    <View style={styles.rightSection}>
      <Text style={styles.time}>{time}</Text>
      {unread && <View style={styles.unreadDot} />}
    </View>
  </TouchableOpacity>
);

const MessagesScreen = () => {
  const [messages, setMessages] = useState(messagesData);

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Messages</Text> */}
      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={{ paddingVertical: 8 }}
        renderItem={({ item }) => (
          <MessageItem
            sender={item.sender}
            message={item.message}
            time={item.time}
            unread={item.unread}
            onPress={() => {
              // Mark as read or navigate
              // Example: setMessages(...)
            }}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    paddingHorizontal: 0,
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
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  avatar: {
    marginRight: 14,
  },
  content: {
    flex: 1,
  },
  sender: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 2,
  },
  message: {
    fontSize: 14,
    color: '#555',
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 48,
  },
  time: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#6C63FF',
    marginTop: 2,
  },
  separator: {
    height: 1,
    backgroundColor: '#EEE',
    marginLeft: 76,
  },
});

export default MessagesScreen;