import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { generateTravelPlan } from '../services/geminiApi';

export default function HomeScreen({ navigation }) {
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!userInput.trim()) {
      Alert.alert('Error', 'Please enter a valid travel request.');
      return;
    }

    setLoading(true);
    try {
      const plan = await generateTravelPlan(userInput);
      setLoading(false);
      navigation.navigate('Result', { plan, request: userInput });
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', 'Failed to generate travel plan. Please check your connection and API key.');
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Text style={styles.title}>Where to Next?</Text>
          <Text style={styles.subtitle}>Enter your destination, days, and budget to get an AI-generated travel plan.</Text>
          
          <TextInput
            style={styles.input}
            placeholder="e.g. Delhi to Manali trip 4 days budget"
            placeholderTextColor="#888"
            value={userInput}
            onChangeText={setUserInput}
            multiline
          />

          {loading ? (
            <ActivityIndicator size="large" color="#2196F3" style={styles.loader} />
          ) : (
            <TouchableOpacity style={styles.button} onPress={handleGenerate}>
              <Text style={styles.buttonText}>Generate Travel Plan</Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity 
            style={styles.secondaryButton} 
            onPress={() => navigation.navigate('SavedTrips')}
          >
            <Text style={styles.secondaryButtonText}>View Saved Trips</Text>
          </TouchableOpacity>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // Slate 50
  },
  inner: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1E293B', // Slate 800
    marginBottom: 12,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B', // Slate 500
    marginBottom: 40,
    textAlign: 'center',
    lineHeight: 24,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    fontSize: 16,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
    minHeight: 120,
    textAlignVertical: 'top',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  button: {
    backgroundColor: '#6366F1', // Indigo 500
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    marginTop: 20,
    paddingVertical: 12,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#6366F1',
    fontSize: 16,
    fontWeight: '600',
  },
  loader: {
    marginVertical: 16,
  }
});
