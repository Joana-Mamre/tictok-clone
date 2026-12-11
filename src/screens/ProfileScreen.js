import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, Dimensions } from 'react-native';
import BottomNav from '../components/BottomNav';

const tileWidth = (Dimensions.get('window').width - 4) / 3;

export default function ProfileScreen({ onNavigate }) {
  const [tab, setTab] = useState('Videos');
  const tiles = [
    ['#ffedd5', '1.2M'],
    ['#ddd6fe', '854K'],
    ['#fee2e2', '642K'],
    ['#cffafe', '490K'],
    ['#fef3c7', '2.1M'],
    ['#e0e7ff', '318K'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>@you</Text>
      </View>
      <ScrollView>
        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>YO</Text>
          </View>
          <Text style={styles.handle}>@you</Text>
          <View style={styles.stats}>
            {[
              ['Following', '128'],
              ['Followers', '12.4K'],
              ['Likes', '4.8M'],
            ].map(([label, value]) => (
              <View key={label} style={styles.stat}>
                <Text style={styles.statValue}>{value}</Text>
                <Text style={styles.statLabel}>{label}</Text>
              </View>
            ))}
          </View>
          <Pressable style={styles.editButton}>
            <Text style={styles.editText}>Edit profile</Text>
          </Pressable>
        </View>
        <View style={styles.tabs}>
          {['Videos', 'Favorites', 'Private'].map((label) => (
            <Pressable key={label} style={styles.tab} onPress={() => setTab(label)}>
              <Text style={[styles.tabText, tab === label && styles.activeTab]}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <View style={styles.grid}>
          {tiles.map(([color, views]) => (
            <View key={color} style={[styles.tile, { backgroundColor: color }]}>
              <Text style={styles.views}>▶ {views}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      <BottomNav active="Profile" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, alignItems: 'center', justifyContent: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  title: { color: '#111', fontSize: 17, fontWeight: '800' },
  profile: { alignItems: 'center', paddingTop: 18 },
  avatar: { width: 92, height: 92, borderRadius: 46, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: '800' },
  handle: { color: '#111', fontWeight: '700', marginTop: 8 },
  stats: { flexDirection: 'row', marginTop: 12 },
  stat: { width: 90, alignItems: 'center' },
  statValue: { color: '#111', fontSize: 16, fontWeight: '800' },
  statLabel: { color: '#777', fontSize: 11, marginTop: 2 },
  editButton: { width: 180, height: 36, borderRadius: 4, borderWidth: 1, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center', marginVertical: 14 },
  editText: { color: '#111', fontWeight: '700' },
  tabs: { height: 44, flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#eee' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabText: { color: '#777' },
  activeTab: { color: '#111', fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 2 },
  tile: { width: tileWidth, height: 150, justifyContent: 'flex-end', padding: 6 },
  views: { color: '#111', fontWeight: '700', fontSize: 11 },
});
