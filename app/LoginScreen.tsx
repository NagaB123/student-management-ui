// LoginScreen.js
import SchoolLogo from '@/components/SchoolLogo';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LoginScreen = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');


  const handleLogin = () => {
    // Here you should validate credentials
    // For demo, we just call onLoginSuccess
    if (onLoginSuccess) onLoginSuccess();
  };

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  const handleChange = (value) => {
    setEmail(value);
    if (value && !isValidEmail(value)) {
      setError('!');
    } else {
      setError('');
    }
  };

  return (
    <View style={styles.container}>
      <SchoolLogo />
      <View style={styles.card}>
        <View style={styles.logoWrapper}>
          <Icon name="account-circle" size={68} color="#6C63FF" />
        </View>
        <Text style={styles.title}>Welcome Back!</Text>

        <View style={styles.inputWrapper}>
          <Icon name="email" size={22} color="#6C63FF" style={styles.inputIcon} />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={handleChange}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#888"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>

        <View style={styles.inputWrapper}>
          <Icon name="lock" size={22} color="#6C63FF" style={styles.inputIcon} />
          <TextInput
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry={!showPassword}
            placeholderTextColor="#888"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={styles.eyeIcon}
          >
            <Icon name={showPassword ? 'eye' : 'eye-off'} size={22} color="#6C63FF" />
          </TouchableOpacity>
        </View>

        <TouchableOpacity>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.loginBtn}
          activeOpacity={0.8}
          onPress={handleLogin}
        >
          <Text style={styles.loginText}>LOGIN</Text>
        </TouchableOpacity>

        <View style={styles.signupWrapper}>
          <Text style={styles.signupText}>Don't have an account?</Text>
          <TouchableOpacity>
            <Text style={styles.signupLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
    justifyContent: 'center',
    padding: 18,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 22,
    padding: 28,
    elevation: 8,
    shadowColor: '#6C63FF',
    shadowOpacity: 0.18,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 18,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#222',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#f8f8ff',
    borderRadius: 10,
    paddingHorizontal: 8,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: Platform.OS === 'ios' ? 36 : 44,
    fontSize: 16,
    color: '#222',
    paddingVertical: 8,
  },
  eyeIcon: {
    padding: 4,
  },
  forgotText: {
    textAlign: 'right',
    color: '#6C63FF',
    marginBottom: 18,
    fontWeight: '600',
  },
  loginBtn: {
    backgroundColor: '#6C63FF',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 18,
  },
  loginText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1.2,
  },
  signupWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
  },
  signupText: {
    color: '#555',
  },
  signupLink: {
    color: '#6C63FF',
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginTop: 6,
    fontSize: 13,
  },
});

export default LoginScreen;