import React, { useState, useEffect, useCallback } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  TouchableOpacity, 
  Alert 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function SavedTripsScreen({ navigation }) {
  const [savedTrips, setSavedTrips] = useState([]);

  useFocusEffect(
    useCallback(() => {
      loadSavedTrips();
    }, [])
  );

  const loadSavedTrips = async () => {
    try {
      const storedTrips = await AsyncStorage.getItem('savedTrips');
      if (storedTrips) {
        setSavedTrips(JSON.parse(storedTrips).reverse());
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to load saved trips.');
    }
  };

  const clearTrips = async () => {
    Alert.alert(
      'Clear Trips',
      'Are you sure you want to delete all saved trips?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('savedTrips');
            setSavedTrips([]);
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.tripCard}
      onPress={() => navigation.navigate('Result', { plan: item.plan, request: item.request })}
    >
      <View style={styles.tripInfo}>
        <Text style={styles.tripTitle}>{item.request}</Text>
        <Text style={styles.tripDate}>{new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {savedTrips.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🏝️</Text>
          <Text style={styles.emptyText}>No saved trips yet.</Text>
          <Text style={styles.emptySubtext}>Your planned adventures will appear here.</Text>
        </View>
      ) : (
        <FlatList
          data={savedTrips}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
        />
      )}
      {savedTrips.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={clearTrips}>
          <Text style={styles.clearButtonText}>Clear All Trips</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  tripCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  tripInfo: {
    flex: 1,
  },
  tripTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    marginBottom: 6,
    textTransform: 'capitalize',
  },
  tripDate: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  arrow: {
    fontSize: 20,
    color: '#6366F1',
    fontWeight: 'bold',
    marginLeft: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
  },
  clearButton: {
    position: 'absolute',
    bottom: 24,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FEE2E2',
  },
  clearButtonText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '700',
  },
});
