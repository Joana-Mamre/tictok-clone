import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet, Dimensions } from 'react-native';
import BottomNav from '../components/BottomNav';

const CARD_WIDTH = (Dimensions.get('window').width - 36) / 2;

export default function DiscoveryScreen({ onNavigate }) {
  const [query, setQuery] = useState('');
  const cards = [
    ['# travel', '12.8M views', '#25f4ee'],
    ['# cooking', '8.4M views', '#fb7185'],
    ['# comedy', '24.1M views', '#facc15'],
    ['# pets', '18.7M views', '#a78bfa'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search"
          placeholderTextColor="#777"
          style={styles.search}
        />
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Trending now</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {['Dance', 'Comedy', 'Gaming', 'Music', 'Travel', 'Food'].map((chip) => (
            <Pressable key={chip} style={styles.chip}>
              <Text style={styles.chipText}>{chip}</Text>
            </Pressable>
          ))}
        </ScrollView>
        <View style={styles.grid}>
          {cards.map(([title, views, color]) => (
            <Pressable key={title} style={[styles.card, { backgroundColor: color }]}>
              <View style={styles.cardOverlay}>
                <Text style={styles.cardTitle}>{title}</Text>
                <Text style={styles.cardViews}>{views}</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
      <BottomNav active="Discover" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { paddingHorizontal: 12, paddingVertical: 8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  search: { height: 38, borderRadius: 6, backgroundColor: '#f1f1f2', textAlign: 'center', color: '#111' },
  content: { padding: 12, paddingBottom: 24 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 12 },
  chips: { flexGrow: 0, marginBottom: 16 },
  chip: { height: 34, borderRadius: 17, backgroundColor: '#f1f1f2', paddingHorizontal: 16, marginRight: 8, justifyContent: 'center' },
  chipText: { color: '#333', fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: CARD_WIDTH, height: 210, borderRadius: 10, marginBottom: 12, overflow: 'hidden', justifyContent: 'flex-end' },
  cardOverlay: { backgroundColor: 'rgba(0,0,0,0.28)', padding: 12 },
  cardTitle: { color: '#fff', fontWeight: '800', fontSize: 17 },
  cardViews: { color: '#fff', fontSize: 12, marginTop: 4 },
});
