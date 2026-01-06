// HomeMain.js
import HorizontalCard from '@/components/HorizontalCard';
import LogoutButton from '@/components/LogoutButton';
import { Colors } from '@/constants/Colors';
import React from 'react';
import { FlatList, TouchableOpacity, Text, View, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { ProfileFetcher } from '../SAL/ProfileService';

// DashboardItemType.js
export const DashboardItemType = {
  PROFILE: 'PROFILE',
  ONLINE_CLASS: 'ONLINE_CLASS',
  ATTENDANCE: 'ATTENDANCE',
  MESSAGES: 'MESSAGES',
  EXAM: 'EXAM',
  SETTINGS: 'SETTINGS',
  PRINT_BILL: 'PRINT_BILL',
  BUS_TRACK: 'BUS_TRACK',
  FEE_DETAILS: 'FEE_DETAILS',
  TEACHERS: 'TEACHERS',
  PTM: 'PTM',
};

const data = [
  { id: '1', label: 'Profile', icon: 'account', color: Colors.app.secondary, type: DashboardItemType.PROFILE },
  { id: '2', label: 'Online Class', icon: 'television-classic', color: Colors.app.secondary, type: DashboardItemType.ONLINE_CLASS },
  { id: '3', label: 'Attendance', icon: 'segment', color: Colors.app.secondary, type: DashboardItemType.ATTENDANCE },
  { id: '4', label: 'Messages', icon: 'message', color: Colors.app.secondary, type: DashboardItemType.MESSAGES },
  { id: '6', label: 'Exam', icon: 'typewriter', color: Colors.app.secondary, type: DashboardItemType.EXAM },
  { id: '7', label: 'Settings', icon: 'cog', color: Colors.app.secondary, type: DashboardItemType.SETTINGS },
  { id: '8', label: 'Print Bill', icon: 'trackpad', color: Colors.app.secondary, type: DashboardItemType.PRINT_BILL },
  { id: '9', label: 'Bus Track', icon: 'eight-track', color: Colors.app.secondary, type: DashboardItemType.BUS_TRACK },
  { id: '10', label: 'Exam', icon: 'typewriter', color: Colors.app.secondary, type: DashboardItemType.EXAM },
  { id: '11', label: 'Fee Details', icon: 'tag-text-outline', color: Colors.app.secondary, type: DashboardItemType.FEE_DETAILS },
  { id: '12', label: 'Teachers', icon: 'tie', color: Colors.app.secondary, type: DashboardItemType.TEACHERS },
  { id: '13', label: 'PTM', icon: 'walk', color: Colors.app.secondary, type: DashboardItemType.PTM },
  // Add more items as needed
];

export default function HomeMain({ navigation }) {

  var resp = ProfileFetcher({ userId: '1' });
  console.log(resp);

  const numColumns = 2;
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[styles.cell, { backgroundColor: item.color }]}
      onPress={() => navigation.navigate('Detail', { label : item.label, type: item.type })}
      activeOpacity={0.8}
    >
      <Icon name={item.icon} size={40} color="#FFF" style={{ marginBottom: 10 }} />
      <Text style={styles.label}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <>

<HorizontalCard
  icon="account"
  mainText="Rahul Singh"
  subText="Class II - F | Reg.No : 123456"
  color="#6C63FF"
  onPress={() => console.log('Card pressed...')}
/>
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      numColumns={numColumns}
      contentContainerStyle={styles.list}
    />
    </>
  );
}

const CARD_SIZE = Dimensions.get('window').width / 2 - 80;

const styles = StyleSheet.create({
  list: { padding: 16 },
  cell: {
    flex: 1,
    margin: 8,
    height: 100,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for iOS
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    // Elevation for Android
    elevation: 4,
  },
  label: {
    marginTop: 8,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#E6E6FA',
  },
});