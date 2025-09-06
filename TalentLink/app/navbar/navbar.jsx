// Navbar.jsx
import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Navbar() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.tab} onPress={() => router.push('/home')}>
        <Ionicons name="home" size={24} color="#004aad" />
       
      </TouchableOpacity>

      <TouchableOpacity style={styles.tab} onPress={() => router.push('/addcv')}>
        <Ionicons name="add-circle" size={24} color="#004aad" />
       
      </TouchableOpacity>

      <TouchableOpacity style={styles.tab} onPress={() => router.push('/profile')}>
        <Ionicons name="person" size={24} color="#004aad" />
       
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#ccc',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 100,
  },
  tab: {
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    color: '#004aad',
    marginTop: 2,
  },
});

