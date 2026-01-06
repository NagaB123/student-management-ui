// SettingsScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const settingsData = [
  {
    id: '1',
    label: 'Notifications',
    icon: 'bell-outline',
    type: 'toggle',
  },
  {
    id: '2',
    label: 'Dark Mode',
    icon: 'weather-night',
    type: 'toggle',
  },
  {
    id: '3',
    label: 'Change Password',
    icon: 'lock-reset',
    type: 'navigation',
  },
  {
    id: '4',
    label: 'About',
    icon: 'information-outline',
    type: 'navigation',
  },
];

const SettingsScreen = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Handle navigation/toggle
  const handlePress = (item) => {
    if (item.type === 'navigation') {
      // Navigate to respective screen (implement as needed)
      // e.g., navigation.navigate(item.label)
      alert(`Go to ${item.label}`);
    }
  };

  const renderSwitch = (item) => {
    if (item.label === 'Notifications') {
      return (
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ false: '#ccc', true: '#6C63FF' }}
          thumbColor={notifications ? '#6C63FF' : '#f4f3f4'}
        />
      );
    }
    if (item.label === 'Dark Mode') {
      return (
        <Switch
          value={darkMode}
          onValueChange={setDarkMode}
          trackColor={{ false: '#ccc', true: '#6C63FF' }}
          thumbColor={darkMode ? '#6C63FF' : '#f4f3f4'}
        />
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {/* <Text style={styles.header}>Settings</Text> */}
      <ScrollView contentContainerStyle={{ padding: 18 }}>
        {settingsData.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.option}
            activeOpacity={item.type === 'navigation' ? 0.7 : 1}
            onPress={() => handlePress(item)}
            disabled={item.type === 'toggle'}
          >
            <View style={styles.iconWrapper}>
              <Icon name={item.icon} size={24} color="#6C63FF" />
            </View>
            <Text style={styles.label}>{item.label}</Text>
            <View style={{ flex: 1 }} />
            {item.type === 'toggle'
              ? renderSwitch(item)
              : (
                <Icon name="chevron-right" size={22} color="#bbb" />
              )}
          </TouchableOpacity>
        ))}
      </ScrollView>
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
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginBottom: 14,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 14,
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
  },
  label: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
});

export default SettingsScreen;