import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import BottomNav from '../components/BottomNav';

export default function InboxScreen({ onNavigate }) {
  const [tab, setTab] = useState('All');
  const notifications = [
    ['JL', 'Jamie liked your video', '2m'],
    ['AK', 'Alex started following you', '18m'],
    ['MR', 'Morgan mentioned you in a comment', '1h'],
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}><Text style={styles.title}>Inbox</Text></View>
      <View style={styles.tabs}>
        {['All', 'Likes', 'Comments', 'Mentions'].map((label) => (
          <Pressable key={label} onPress={() => setTab(label)} style={styles.tab}>
            <Text style={[styles.tabText, tab === label && styles.activeTab]}>{label}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        {notifications.map(([initials, message, time]) => (
          <View key={message} style={styles.row}>
            <View style={styles.avatar}><Text style={styles.avatarText}>{initials}</Text></View>
            <View style={styles.rowText}>
              <Text style={styles.message}>{message}</Text>
              <Text style={styles.time}>{time}</Text>
            </View>
            <View style={styles.preview} />
          </View>
        ))}
      </ScrollView>
      <BottomNav active="Inbox" onNavigate={onNavigate} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, alignItems: 'center', justifyContent: 'center', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  title: { color: '#111', fontSize: 17, fontWeight: '800' },
  tabs: { height: 44, flexDirection: 'row', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  tab: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tabText: { color: '#777', fontSize: 13 },
  activeTab: { color: '#111', fontWeight: '800' },
  content: { padding: 14 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '800' },
  rowText: { flex: 1, marginHorizontal: 12 },
  message: { color: '#111', fontSize: 14 },
  time: { color: '#999', fontSize: 11, marginTop: 4 },
  preview: { width: 44, height: 58, borderRadius: 4, backgroundColor: '#dbeafe' },
});
