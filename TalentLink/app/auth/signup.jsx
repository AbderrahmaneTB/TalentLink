// app/auth/Signup.jsx
import React, { useState } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  View,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import axios from 'axios';

export default function Signup() {
  const router = useRouter();
  const navigate = (to) => router.push(to);

const baseURL = Platform.OS === 'web'
  ? 'http://localhost:5000'         
  : 'http://192.168.1.38:5000';

  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
  if (!name || !email || !password) {
    Alert.alert('Error', 'All fields are required');
    return;
  }

  try {
    const res = await axios.post(
      `${baseURL}/auth/signup`,
      { name, email, password },
      { withCredentials: true }
    );

    const { status, message, error } = res.data;

    if (status === 'pending') {
      if (status === 'pending') {
  if (Platform.OS === 'web') {
    window.alert(message);
  } else {
    Alert.alert('Verify Email', message);
  }
} 
    
    } else {
      Alert.alert('Signup Failed', error || 'Unknown error');
    }
  } catch (err) {
    console.error('Signup error:', err);
    Alert.alert('Network Error', err.response?.data?.error || err.message);
  }
};

  return (
    <LinearGradient colors={['#3f77c9', '#004aad']} style={styles.gradient}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.container}
      >
        <Text style={styles.header}>Create Account</Text>
        <Text style={styles.subheader}>Enter your details below</Text>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="Full Name"
            placeholderTextColor="#aaa"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#aaa"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={handleSubmit}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={() => navigate('/auth/signin')}>
          <Text style={styles.backLink}>← Already have an account? Sign In</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient:  { flex: 1 },
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  header:    { fontSize: 28, fontWeight: '700', color: '#FFF', textAlign: 'center' },
  subheader: { fontSize: 14, color: '#E0E6F0', textAlign: 'center', marginBottom: 24 },
  card: {
    backgroundColor: '#EEF2F7',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 16,
    elevation: 8,
  },
  input: {
    height: 48,
    backgroundColor: '#FFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#333',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#004aad',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  backLink:   { textAlign: 'center', color: '#E0E6F0', marginTop: 16, fontSize: 14 },
});
