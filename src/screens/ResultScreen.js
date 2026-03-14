import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Alert,
  Platform 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TravelCard from '../components/TravelCard';

const parseToSections = (text) => {
  if (!text) return [];
  const lines = text.split('\n');
  const sections = [];
  let currentTitle = 'Travel Plan';
  let currentContent = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const cleanLine = line.replace(/[*#:]/g, '').trim();
    const isKnownHeader = /^(Day \d|Trip Overview|Top Places|Budget Hotel|Estimated Budget|Packing List|Itinerary)/i.test(cleanLine);
    
    if (isKnownHeader && cleanLine.length < 40) {
      if (currentContent.length > 0) {
        sections.push({ title: currentTitle, content: currentContent.join('\n\n') });
        currentContent = [];
      }
      currentTitle = cleanLine;
    } else {
      currentContent.push(line);
    }
  }

  if (currentContent.length > 0 || sections.length === 0) {
    sections.push({ title: currentTitle, content: currentContent.join('\n\n') });
  }

  return sections;
};

export default function ResultScreen({ route, navigation }) {
  const { plan, request } = route.params;
  const sections = parseToSections(plan);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    checkIfSaved();
  }, []);

  const checkIfSaved = async () => {
    try {
      const storedTrips = await AsyncStorage.getItem('savedTrips');
      if (storedTrips) {
        const trips = JSON.parse(storedTrips);
        const exists = trips.some(t => t.request === request);
        setIsSaved(exists);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveTrip = async () => {
    try {
      const storedTrips = await AsyncStorage.getItem('savedTrips');
      let trips = storedTrips ? JSON.parse(storedTrips) : [];

      if (!trips.some(t => t.request === request)) {
        trips.push({
          id: Date.now().toString(),
          request,
          plan,
          date: new Date().toISOString(),
        });
        await AsyncStorage.setItem('savedTrips', JSON.stringify(trips));
        setIsSaved(true);
        Alert.alert('Success', 'Trip saved successfully!');
      } else {
        Alert.alert('Info', 'This trip is already saved.');
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to save trip.');
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>{request}</Text>
        
        {sections.map((section, index) => (
          <TravelCard key={index} title={section.title} content={section.content} />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.saveButton, isSaved && styles.savedButton]} 
          onPress={handleSaveTrip}
          disabled={isSaved}
        >
          <Text style={styles.saveButtonText}>
            {isSaved ? 'Trip Saved' : 'Save Trip'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 120,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#1E293B',
    marginHorizontal: 20,
    marginBottom: 20,
    textAlign: 'center',
    textTransform: 'capitalize',
    letterSpacing: -0.5,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
    borderTopWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10,
  },
  saveButton: {
    backgroundColor: '#6366F1',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  savedButton: {
    backgroundColor: '#94A3B8',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
