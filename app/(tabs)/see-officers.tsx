import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import { getOfficers } from '../database';

interface Officer {
  id: number;
  name: string;
  badgeNumber: string;
  department: string;
}

export default function SeeOfficersScreen() {
  const [officers, setOfficers] = useState<Officer[]>([]);

  useEffect(() => {
    loadOfficers();
  }, []);

  const loadOfficers = () => {
    try {
      const officerData = getOfficers();
      setOfficers(officerData);
    } catch (error) {
      console.error('Error loading officers:', error);
      Alert.alert('Error', 'Failed to load officers');
    }
  };

  const renderOfficer = ({ item }: { item: Officer }) => (
    <View style={styles.officerCard}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.badge}>Badge: {item.badgeNumber}</Text>
      <Text style={styles.department}>{item.department}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Officers List</Text>
      {officers.length === 0 ? (
        <Text style={styles.emptyText}>No officers found. Add some officers first.</Text>
      ) : (
        <FlatList
          data={officers}
          renderItem={renderOfficer}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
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
    marginBottom: 20,
    color: '#333',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginTop: 50,
  },
  listContainer: {
    paddingBottom: 20,
  },
  officerCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  badge: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  department: {
    fontSize: 14,
    color: '#666',
  },
});
