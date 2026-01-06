import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function LogoutButton({ onLogout }: { onLogout: () => void }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onLogout} accessibilityLabel="Logout">
      <MaterialIcons name="logout" size={32} color="#ff4d4f" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    margin: 10,
  },
});