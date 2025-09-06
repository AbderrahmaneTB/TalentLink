// app/Profile.jsx
import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Platform,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';

export default function Profile() {
  const router = useRouter();

  const baseURL =
    Platform.OS === 'web'
      ? 'http://localhost:5000'
      : Platform.OS === 'android'
      ? 'http://10.0.2.2:5000'
      : 'http://192.168.1.38:5000';

  const axiosInstance = axios.create({
    baseURL,
    withCredentials: true,
    headers: { 'Content-Type': 'application/json' },
    timeout: 8000,
  });

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get('/auth/getuser');
      const payload = res?.data?.data ?? res?.data ?? null;
      setUser(payload);
    } catch (err) {
      console.warn('fetchUser error', err?.message ?? err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []); // axiosInstance has stable values here

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Simple logout: POST then fallback to GET if needed
  const doLogout = async () => {
    try {
      const res = await axiosInstance.post('/auth/logout', {});
      if (res.status >= 200 && res.status < 300) {
        // success
        router.replace('/auth/signin');
        return;
      }
      Alert.alert('Logout', `Unexpected response: ${res.status}\n${JSON.stringify(res.data)}`);
    } catch (err) {
      const status = err?.response?.status;
      const data = err?.response?.data;

      // If server doesn't accept POST, try GET as a fallback
      if (status === 404 || status === 405) {
        try {
          const resGet = await axiosInstance.get('/auth/logout');
          if (resGet.status >= 200 && resGet.status < 300) {
            router.replace('/auth/signin');
            return;
          }
          Alert.alert('Logout (GET)', `Unexpected: ${resGet.status}\n${JSON.stringify(resGet.data)}`);
          return;
        } catch (errGet) {
          console.warn('Logout GET failed', errGet);
          Alert.alert(
            'Logout failed',
            `GET attempt failed.\nStatus: ${errGet?.response?.status ?? 'no response'}\n${
              JSON.stringify(errGet?.response?.data ?? errGet?.message)
            }`
          );
          return;
        }
      }

      // Common helpful diagnostics:
      if (err?.request && !err?.response) {
        // request sent, no response (network / CORS / server down)
        Alert.alert(
          'Logout failed — no response',
          `No response from server at ${baseURL}/auth/logout.\nMake sure server is running and reachable from your device.\n\nError: ${err.message}`
        );
      } else {
        // server returned a response (4xx/5xx)
        Alert.alert(
          'Logout failed',
          `Status: ${status ?? 'unknown'}\nResponse: ${JSON.stringify(data ?? err.message)}`
        );
      }
    }
  };

  const confirmLogout = () => {
    Alert.alert('Confirm Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: doLogout },
    ]);
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.full}>
        <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#004aad" />
        </View>
      </SafeAreaView>
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.full}>
        <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
        <View style={styles.center}>
          <View style={styles.errorBox}>
            <Text style={styles.errorText}>Unable to load profile.</Text>
            <Text style={styles.errorSubtext}>Please check your connection or sign in again.</Text>

            <View style={styles.errorActions}>
              <TouchableOpacity style={styles.retryButton} onPress={fetchUser}>
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.signinButton}
                onPress={() => router.replace('/auth/signin')}
              >
                <Text style={styles.signinText}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar backgroundColor="#FFFFFF" barStyle="dark-content" />
      <View style={styles.container}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitial}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Full Name</Text>
          <Text style={styles.value}>{user.name}</Text>

          <Text style={[styles.label, { marginTop: 20 }]}>Email Address</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        <TouchableOpacity style={styles.addCvButton} onPress={() => router.push('/addcv')}>
          <Text style={styles.addCvText}>+ Add New CV</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={confirmLogout}>
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  full: { flex: 1, backgroundColor: '#FFFFFF' },
  container: { flex: 1, padding: 24, backgroundColor: '#FFFFFF' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24, backgroundColor: '#FFFFFF' },

  avatarCircle: {
    alignSelf: 'center',
    marginTop: Platform.OS === 'android' ? (StatusBar.currentHeight ?? 24) + 20 : 40,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  avatarInitial: { fontSize: 40, fontWeight: '700', color: '#004aad' },

  card: {
    marginLeft: 10,
    marginRight: 10,
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 24,
    marginTop: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  label: { fontSize: 12, color: '#666', textTransform: 'uppercase', marginBottom: 6 },
  value: { fontSize: 20, color: '#222', fontWeight: '600' },

  addCvButton: {
    marginTop: 18,
    backgroundColor: '#fff',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 1,
    marginLeft: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e6e6e6',
  },
  addCvText: { color: '#004aad', fontSize: 16, fontWeight: '600' },

  logoutButton: {
    marginLeft: 10,
    marginRight: 10,
    marginTop: 24,
    backgroundColor: '#c00',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  logoutText: { color: '#FFF', fontSize: 16, fontWeight: '600' },

  /* Error box */
  errorBox: {
    width: '92%',
    maxWidth: 560,
    padding: 18,
    borderRadius: 14,
    backgroundColor: '#fff',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
  },
  errorText: { fontSize: 18, fontWeight: '800', color: '#B00020', textAlign: 'center', marginBottom: 6 },
  errorSubtext: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 14 },

  errorActions: { flexDirection: 'row' },
  retryButton: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, backgroundColor: '#004aad', marginRight: 8, elevation: 2 },
  retryText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  signinButton: { paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, backgroundColor: '#eee', elevation: 1 },
  signinText: { color: '#004aad', fontWeight: '700', fontSize: 14 },
});
