// DetailScreen.js
import React, { useLayoutEffect } from 'react';
import { View, Text } from 'react-native';
import ProfileScreen from './profilescreen';
import { DashboardItemType } from './homemain';
import MessagesScreen from './messagesscreen';
import OnlineClassScreen from './onlineclassscreen';
import AttendanceScreen from './attendancescreen';
import ExamScreen from './examscreen';
import SettingsScreen from './settingsscreen';
import TeachersScreen from './teachersscreen';

export default function DetailScreen({ route, navigation }) {
  const { label, type } = route.params;

  const handleLogout = () => {
    console.log('handleLogout successful');
  };

  // Set title when screen mounts or type changes
  useLayoutEffect(() => {
    navigation.setOptions({
      title: headerTextMap[type] || label || 'Dashboard'
    });
  }, [navigation, type, label]);


  const headerTextMap = {
    [DashboardItemType.PROFILE]: 'Profile',
    [DashboardItemType.ONLINE_CLASS]: 'Online Classes',
    [DashboardItemType.ATTENDANCE]: 'Attendance',
    [DashboardItemType.MESSAGES]: 'Messages',
    [DashboardItemType.EXAM]: 'Exams',
    [DashboardItemType.SETTINGS]: 'Settings',
    [DashboardItemType.PRINT_BILL]: 'Print Bill',
    [DashboardItemType.BUS_TRACK]: 'Bus Track',
    [DashboardItemType.FEE_DETAILS]: 'Fee Details',
    [DashboardItemType.TEACHERS]: 'Teachers',
    [DashboardItemType.PTM]: 'PTM',
  };

  function renderScreen() {
    switch (type) {
      case DashboardItemType.PROFILE:
        return <ProfileScreen onLogout={handleLogout}/>;
      case DashboardItemType.ONLINE_CLASS:
        return <OnlineClassScreen/>;
      case DashboardItemType.ATTENDANCE:
        return <AttendanceScreen/>;
      case DashboardItemType.MESSAGES:
        return <MessagesScreen/>;
      case DashboardItemType.EXAM:
        return <ExamScreen/>;
      case DashboardItemType.SETTINGS:
        return <SettingsScreen/>;
      case DashboardItemType.PRINT_BILL:
        return <Text>Print Bill - feature coming soon..</Text>;
      case DashboardItemType.BUS_TRACK:
        return <Text>Bus Track - feature coming soon..</Text>;
      case DashboardItemType.FEE_DETAILS:
        return <Text>Fee Details - feature coming soon..</Text>;
      case DashboardItemType.TEACHERS:
        return <TeachersScreen/>;
      case DashboardItemType.PTM:
        return <Text>PTM - feature coming soon..</Text>;
      default:
        return <Text>Unknown screen</Text>;
    }
  }

  return (
    renderScreen()
  );
}