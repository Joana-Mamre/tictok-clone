import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';

export default function UploadScreen({ onNavigate }) {
  const [caption, setCaption] = useState('');
  const [privacy, setPrivacy] = useState('Public');
  const [allowComments, setAllowComments] = useState(true);
  const [allowDuet, setAllowDuet] = useState(true);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={() => onNavigate('Home')}><Text style={styles.headerAction}>Cancel</Text></Pressable>
        <Text style={styles.title}>New post</Text>
        <Pressable style={styles.postButton}><Text style={styles.postText}>Post</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.preview}>
          <View style={styles.previewArt}>
            <Text style={styles.previewIcon}>▶</Text>
          </View>
          <Text style={styles.previewLabel}>Preview</Text>
        </View>
        <TextInput
          value={caption}
          onChangeText={setCaption}
          placeholder="Write a caption..."
          placeholderTextColor="#999"
          multiline
          style={styles.caption}
        />
        <Pressable style={styles.row}>
          <Text style={styles.rowLabel}>Add hashtags</Text>
          <Text style={styles.rowValue}>#</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={() => setPrivacy(privacy === 'Public' ? 'Friends' : 'Public')}>
          <Text style={styles.rowLabel}>Who can view this</Text>
          <Text style={styles.rowValue}>{privacy} ›</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={() => setAllowComments((value) => !value)}>
          <Text style={styles.rowLabel}>Allow comments</Text>
          <Text style={[styles.toggle, allowComments && styles.toggleOn]}>{allowComments ? 'ON' : 'OFF'}</Text>
        </Pressable>
        <Pressable style={styles.row} onPress={() => setAllowDuet((value) => !value)}>
          <Text style={styles.rowLabel}>Allow Duet and Stitch</Text>
          <Text style={[styles.toggle, allowDuet && styles.toggleOn]}>{allowDuet ? 'ON' : 'OFF'}</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  title: { color: '#111', fontSize: 17, fontWeight: '800' },
  headerAction: { color: '#333', width: 58 },
  postButton: { width: 58, height: 32, borderRadius: 16, backgroundColor: '#fe2c55', alignItems: 'center', justifyContent: 'center' },
  postText: { color: '#fff', fontWeight: '800' },
  content: { padding: 16 },
  preview: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  previewArt: { width: 100, height: 132, borderRadius: 8, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  previewIcon: { color: '#fff', fontSize: 28 },
  previewLabel: { color: '#111', fontWeight: '700', marginLeft: 14 },
  caption: { height: 110, borderRadius: 8, backgroundColor: '#f5f5f5', padding: 12, color: '#111', textAlignVertical: 'top', marginBottom: 10 },
  row: { height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#eee' },
  rowLabel: { color: '#111', fontWeight: '600' },
  rowValue: { color: '#777' },
  toggle: { color: '#999', fontWeight: '800', fontSize: 11 },
  toggleOn: { color: '#25a16d' },
});
