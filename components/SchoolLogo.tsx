// SchoolLogo.js
import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// If you have a logo image, import it
// import logoImg from './assets/school_logo.png';

const SchoolLogo = ({
  size = 88,
  backgroundColor = '#6C63FF',
  iconColor = '#fff',
  schoolName = 'Vels Montessori',
  // logoSource = logoImg, // Uncomment if using your own image
}) => (
  <View style={styles.container}>
    <View style={[styles.logoCircle, { width: size, height: size, borderRadius: size / 2, backgroundColor }]}>
      {/* Use your image logo or fallback to icon */}
      {/* <Image source={logoSource} style={{ width: size - 16, height: size - 16, resizeMode: 'contain' }} /> */}
      <Icon name="school-outline" size={size - 22} color={iconColor} />
    </View>
    <Text style={styles.schoolName}>{schoolName}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 18,
  },
  logoCircle: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#6C63FF',
    elevation: 4,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.14,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
  },
  schoolName: {
    marginTop: 10,
    fontSize: 30,
    fontWeight: 'bold',
    color: '#222',
    letterSpacing: 1,
    textAlign: 'center',
  },
});

export default SchoolLogo;