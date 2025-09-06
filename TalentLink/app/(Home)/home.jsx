import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Dimensions,
  StatusBar,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import Card from '../Card/Card';

const { width } = Dimensions.get('window');
const CARD_MARGIN = 10;

const baseURL = Platform.OS === 'web'
  ? 'http://localhost:5000'         
  : 'http://192.168.1.38:5000';

axios.defaults.baseURL = baseURL;

export default function Home() {
  const router = useRouter();
  const [cvList, setCvList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  const normalize = (res) => {
    if (Array.isArray(res?.data?.data)) return res.data.data;
    if (Array.isArray(res?.data)) return res.data;
    return [];
  };

  const resolvePhoto = (photo) => {
    if (!photo) return null;
    if (photo.startsWith('http') || photo.startsWith('data:')) return photo;
    const prefix = baseURL.endsWith('/') ? baseURL.slice(0, -1) : baseURL;
    return photo.startsWith('/') ? `${prefix}${photo}` : `${prefix}/${photo}`;
  };

  useEffect(() => {
    axios.get('/getcv')
      .then(res => {
        const list = normalize(res);
        const transformed = list.map(item => ({ ...item, photoUrl: resolvePhoto(item.photo) }));
        setCvList(transformed);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = () => {
    if (!searchText.trim()) return;
    setLoading(true);
    axios.get('/searchcv', { params: { query: searchText } })
      .then(res => {
        const list = normalize(res);
        const transformed = list.map(item => ({ ...item, photoUrl: resolvePhoto(item.photo) }));
        setCvList(transformed);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  return (
    <LinearGradient colors={['#3f77c9', '#004aad']} style={styles.gradient}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>TalentLink</Text>
          <TouchableOpacity style={styles.signInButton} onPress={() => router.push('/auth/signin')}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.accentLine} />

        <View style={styles.searchRow}>
          <Ionicons name="search" size={20} color="#666" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, job, email..."
            placeholderTextColor="#666"
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
          />
          <TouchableOpacity onPress={handleSearch}>
            <Ionicons name="arrow-forward-circle" size={28} color="#004aad" />
          </TouchableOpacity>
        </View>

        {loading ? (
          <ActivityIndicator size="large" color="#fff" style={{ marginTop: 40 }} />
        ) : (
          <ScrollView contentContainerStyle={styles.grid}>
            {cvList.length === 0 ? (
              <Text style={styles.emptyText}>No profiles to show</Text>
            ) : (
              cvList.map((item, idx) => (
                <View key={idx.toString()} style={styles.cardWrapper}>
                  <Card
                    thumbnail={item.photoUrl}
                    title={item.name}
                    subtitle={item.job}
                    email={item.email}
                    phone={item.phone}
                    onPress={() => router.push(`/profile/${item._id ?? item.id ?? idx}`)}
                  />
                </View>
              ))
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: { flex: 1, backgroundColor: '#EEF2F7' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight + 10 : 10,
    paddingBottom: 10,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#004aad' },
  signInButton: {
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 20,
  },
  signInText: { color: '#004aad', fontSize: 14, fontWeight: '600' },
  accentLine: {
    height: 4,
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 2,
    marginBottom: 15,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 15,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    height: 36,
    color: '#333',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: CARD_MARGIN,
    paddingBottom: 90,
  },
  cardWrapper: {
    width: '48%',
    marginBottom: CARD_MARGIN * 2,
  },
  emptyText: {
    flex: 1,
    textAlign: 'center',
    color: '#fff',
    marginTop: 50,
    fontSize: 16,
  },
});
