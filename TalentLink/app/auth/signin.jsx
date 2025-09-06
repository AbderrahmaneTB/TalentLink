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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';

export default function SignIn() {

const baseURL = Platform.OS === 'web'
  ? 'http://localhost:5000'         
  : 'http://192.168.1.38:5000';

  const router = useRouter();
  const navigate = (to) => router.push(to);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async () => {
    console.log('SignIn payload:', { email, password });

    if (!email || !password) {
      alert('Email and password are required');
      return;
    }

    try {
      const res = await axios.post(
        `${baseURL}/auth/login`,
        { email, password },
        { withCredentials: true }
      );

      console.log('SignIn response:', res.data);

      if (res.data.status === 'success') {
        navigate('/home');
      } else {
        alert(res.data.error || res.data.Error || 'Invalid credentials');
      }
    } catch (err) {
      console.error('SignIn network error:', err);
      alert('Network error');
    }
  };

  return (
    <LinearGradient colors={['#004aad', '#3f77c9']} style={styles.gradient}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : null}
        style={styles.container}
      >
        <Text style={styles.header}>Welcome Back</Text>
        <Text style={styles.subheader}>Sign in to your account</Text>

        <View style={styles.card}>
          <View style={styles.inputRow}>
            <Ionicons name="mail-outline" size={20} color="#004aad" />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#aaa"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.inputRow}>
            <Ionicons name="lock-closed-outline" size={20} color="#004aad" />
            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#aaa"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity
            style={styles.button}
            activeOpacity={0.8}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don’t have an account?</Text>
          <TouchableOpacity onPress={() => router.push('/auth/signup')}>
            <Text style={styles.footerLink}> Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    color: '#FFF',
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#E0E6F0',
    textAlign: 'center',
    marginBottom: 32,
  },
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
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#004aad',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: { color: '#E0E6F0' },
  footerLink: { color: '#FFF', fontWeight: '600' },
});
