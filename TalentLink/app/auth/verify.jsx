import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, Alert, StyleSheet, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import axios from 'axios';

export default function Verify() {
  const router = useRouter();
  const { token } = useLocalSearchParams(); // token from dynamic route [token]

const baseURL = Platform.OS === 'web'
  ? 'http://localhost:5000'         
  : 'http://192.168.1.38:5000';


  useEffect(() => {
    if (!token) return;

    axios.get(`${baseURL}/auth/verify/${token}`)
      .then(({ data }) => {
        if (data.status === 'success') {
          Alert.alert(
            'Verified!',
            'Your account has been successfully verified.',
            [{ text: 'OK', onPress: () => router.push('/home') }],
            { cancelable: false }
          );
        } else {
          Alert.alert('Verification Failed', data.error || 'Invalid link', [
            { text: 'Back', onPress: () => router.push('/auth/signin') }
          ]);
        }
      })
      .catch(err => {
        console.error("Verification error:", err);
        Alert.alert('Network Error', err.message, [
          { text: 'Back', onPress: () => router.push('/auth/signin') }
        ]);
      });
  }, [token]);

  return (
    <View style={styles.wrap}>
      <ActivityIndicator size="large" color="#004aad" />
      <Text style={{ marginTop: 12 }}>Verifying your account...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fc'
  }
});
