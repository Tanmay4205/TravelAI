import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TravelCard({ title, content }) {
  if (!content || content.trim() === '') return null;

  const getIcon = (title) => {
    const t = title.toLowerCase();
    if (t.includes('overview')) return '🌍';
    if (t.includes('day')) return '📅';
    if (t.includes('hotel') || t.includes('stay')) return '🏨';
    if (t.includes('budget')) return '💰';
    if (t.includes('pack')) return '🎒';
    if (t.includes('itinerary')) return '🗺️';
    if (t.includes('top')) return '🌟';
    return '📍';
  };

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Text style={styles.icon}>{getIcon(title)}</Text>
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.divider} />

      <Text style={styles.content}>{content.trim()}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginVertical: 10,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 20,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginBottom: 16,
  },
  content: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 24,
  },
});