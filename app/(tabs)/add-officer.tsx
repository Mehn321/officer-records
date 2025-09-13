import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { addOfficer, initDB } from '../database';

export default function AddOfficerScreen() {
  const [name, setName] = useState('');
  const [badgeNumber, setBadgeNumber] = useState('');
  const [department, setDepartment] = useState('');
  const router = useRouter();

  const handleAddOfficer = () => {
    if (!name || !badgeNumber || !department) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    initDB();
    const success = addOfficer(name, badgeNumber, department);
    if (success) {
      Alert.alert('Success', 'Officer added successfully');
      setName('');
      setBadgeNumber('');
      setDepartment('');
      router.replace('/(tabs)');
    } else {
      Alert.alert('Error', 'Failed to add officer');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Officer</Text>
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Badge Number"
        value={badgeNumber}
        onChangeText={setBadgeNumber}
      />
      <TextInput
        style={styles.input}
        placeholder="Department"
        value={department}
        onChangeText={setDepartment}
      />
      <Button title="Add Officer" onPress={handleAddOfficer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
