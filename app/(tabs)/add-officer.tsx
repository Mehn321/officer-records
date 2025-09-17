import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { addOfficer, Officer } from '../database';

export default function AddOfficerScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rank, setRank] = useState('');
  const [department, setDepartment] = useState('');

  const handleAddOfficer = async () => {
    if (!name || !email || !password || !rank || !department) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const officer: Officer = {
        name,
        email,
        password,
        rank,
        department,
      };

      const result = await addOfficer(officer);
      if (result) {
        Alert.alert('Success', 'Officer added successfully');
        // Clear form
        setName('');
        setEmail('');
        setPassword('');
        setRank('');
        setDepartment('');
      } else {
        Alert.alert('Error', 'Failed to add officer');
      }
    } catch (error) {
      console.error('Error adding officer:', error);
      Alert.alert('Error', 'Failed to add officer');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Add New Officer</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TextInput
        style={styles.input}
        placeholder="Rank"
        value={rank}
        onChangeText={setRank}
      />
      <TextInput
        style={styles.input}
        placeholder="Department"
        value={department}
        onChangeText={setDepartment}
      />
      <TouchableOpacity style={styles.button} onPress={handleAddOfficer}>
        <Text style={styles.buttonText}>Add Officer</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  button: {
    backgroundColor: '#28a745',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
