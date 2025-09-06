import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image, ActivityIndicator, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Card({ thumbnail, title, subtitle, email, phone, onPress }) {
  const [imgLoading, setImgLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.thumbWrap}>
        {thumbnail && !imgError ? (
          <>
            <Image
              source={{ uri: thumbnail }}
              style={styles.thumbnail}     // NO resizeMode in styles
              resizeMode="cover"          // pass as prop
              onLoadStart={() => setImgLoading(true)}
              onLoadEnd={() => setImgLoading(false)}
              onError={(e) => {
                console.warn('Image load error for', title, thumbnail, e.nativeEvent ?? e);
                setImgLoading(false);
                setImgError(true);
              }}
            />
            {imgLoading && <ActivityIndicator style={styles.loading} />}
          </>
        ) : (
          <View style={styles.fallback}>
            <Text style={styles.fallbackInitial}>{title ? title.charAt(0).toUpperCase() : '?'}</Text>
          </View>
        )}
      </View>

      <View style={styles.body}>
        <Text style={styles.role}>{subtitle?.toUpperCase?.() ?? ''}</Text>
        <Text style={styles.name}>{title}</Text>
        <View style={styles.metaRow}>
          <Ionicons name="mail-outline" size={14} color="#4b5563" />
          <Text style={styles.metaText}>{email}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="call-outline" size={14} color="#ef4444" />
          <Text style={styles.metaText}>{phone}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.04,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 6 },
      },
      android: {
        elevation: 2,
      },
      web: {
        boxShadow: '0px 6px 10px rgba(0,0,0,0.04)',
      },
    }),
  },
  thumbWrap: {
    height: 120,
    backgroundColor: '#e6edf8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    // DO NOT include resizeMode here
  },
  loading: {
    position: 'absolute',
  },
  fallback: {
    width: '100%',
    height: '100%',
    backgroundColor: '#e9edf2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallbackInitial: {
    fontSize: 28,
    fontWeight: '700',
    color: '#004aad',
  },
  body: {
    padding: 12,
    backgroundColor: '#fff',
  },
  role: {
    fontSize: 12,
    color: '#9ca3af',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 6,
  },
  metaText: {
    marginLeft: 8,
    color: '#374151',
    fontSize: 13,
  },
});
