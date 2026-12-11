import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import BottomNav from '../components/BottomNav';

export default function FriendsScreen({ onNavigate }) {
  const [following, setFollowing] = useState({});
  const people = [
    ['@mia.k', 'Mia Kim', '#fb7185'],
    ['@alexrun', 'Alex Rivera', '#38bdf8'],
    ['@chefnoah', 'Noah Chen', '#fbbf24'],
    ['@lunaart', 'Luna Park', '#a78bfa'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Friends</Text>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>People you may know</Text>
        {people.map(([handle, name, color]) => (
          <View key={handle} style={styles.person}>
            <View style={[styles.avatar, { backgroundColor: color }]}>
              <Text style={styles.avatarText}>{name.slice(0, 2).toUpperCase()}</Text>
            </View>
            <View style={styles.personText}>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.handle}>{handle}</Text>
            </View>
            <Pressable
              style={[styles.followButton, following[handle] && styles.followingButton]}
              onPress={() => setFollowing((current) => ({ ...current, [handle]: !current[handle] }))}
            >
              <Text style={[styles.followText, following[handle] && styles.followingText]}>
                {following[handle] ? 'Following' : 'Follow'}
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
      <BottomNav active="Friends" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, alignItems: 'center', justifyContent: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  title: { color: '#111', fontSize: 17, fontWeight: '800' },
  content: { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '800', color: '#111', marginBottom: 12 },
  person: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  avatar: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '800' },
  personText: { flex: 1, marginLeft: 12 },
  name: { color: '#111', fontWeight: '700' },
  handle: { color: '#777', marginTop: 3 },
  followButton: { width: 86, height: 34, borderRadius: 4, backgroundColor: '#fe2c55', alignItems: 'center', justifyContent: 'center' },
  followingButton: { backgroundColor: '#f1f1f2' },
  followText: { color: '#fff', fontWeight: '700' },
  followingText: { color: '#333' },
});
