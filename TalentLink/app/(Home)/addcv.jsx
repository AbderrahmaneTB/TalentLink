import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView, Image,Platform } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

export default function Addcv() {
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [photo, setPhoto] = useState(null);

const baseURL = Platform.OS === 'web'
  ? 'http://localhost:5000'         
  : 'http://192.168.1.38:5000';
  

const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 0.7,
  });

  if (!result.canceled && result.assets && result.assets.length > 0) {
    setPhoto(result.assets[0].uri);
  }
};
const handleSubmit = async () => {
  if (!photo || !name || !title || !email || !phone) {
    alert('Please fill in all fields');
    return;
  }

  try {
    const response = await axios.post(`http://192.168.56.1:5000/addcv`, {
      photo,
      name,
      job: title,  
      email,
      password: '123456',  
      phone
    });

    if (response.data.status === 'success') {
      alert('CV saved!');
    } else {
      alert('Failed to save CV');
    }
  } catch (error) {
    console.error('Error submitting CV:', error);
    alert('Submission failed');
  }
};

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.form} keyboardShouldPersistTaps="handled">
        <Text style={styles.heading}>Add Your Profile</Text>

        <TouchableOpacity style={styles.photoPlaceholder} onPress={pickImage}>
          {photo
            ? <Image source={{ uri: photo }} style={styles.photo} />
            : <Text style={styles.photoText}>Tap to add photo</Text>
          }
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Job Title"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Email Address"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitText} onPress={handleSubmit}>Save Profile</Text>
        </TouchableOpacity>
      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EEF2F7',
  },
  form: {
    padding: 20,
  },
  heading: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    color: '#004aad',
    alignSelf: 'center',
  },
  photoPlaceholder: {
    backgroundColor: '#fff',
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 20,
    elevation: 3,
  },
  photoText: {
    color: '#888',
    fontSize: 12,
  },
  photo: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 15,
    elevation: 1,
  },
  submitButton: {
    backgroundColor: '#004aad',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
  },
  submitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
