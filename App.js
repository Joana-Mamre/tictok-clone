import React, { useState } from 'react';
import { Modal, View, Text, TextInput, Pressable, StyleSheet, ScrollView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import FeedScreen from './src/screens/FeedScreen';
import DiscoveryScreen from './src/screens/DiscoveryScreen';
import FriendsScreen from './src/screens/FriendsScreen';
import InboxScreen from './src/screens/InboxScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import UploadScreen from './src/screens/UploadScreen';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('Home');
  const [commentItem, setCommentItem] = useState(null);
  const [shareItem, setShareItem] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState([
    { id: '1', author: '@skywalker', text: 'This is incredible 🔥', likes: 48 },
    { id: '2', author: '@nightowl', text: 'The soundtrack fits perfectly.', likes: 21 },
  ]);

  const renderScreen = () => {
    if (activeScreen === 'Home') {
      return (
        <FeedScreen
          onNavigate={setActiveScreen}
          onOpenComments={setCommentItem}
          onOpenShare={setShareItem}
        />
      );
    }
    if (activeScreen === 'Discover') return <DiscoveryScreen onNavigate={setActiveScreen} />;
    if (activeScreen === 'Friends') return <FriendsScreen onNavigate={setActiveScreen} />;
    if (activeScreen === 'Create') return <UploadScreen onNavigate={setActiveScreen} />;
    if (activeScreen === 'Inbox') return <InboxScreen onNavigate={setActiveScreen} />;
    if (activeScreen === 'Profile') return <ProfileScreen onNavigate={setActiveScreen} />;
    return null;
  };

  const addComment = () => {
    const text = commentText.trim();
    if (!text) return;
    setComments((current) => [
      ...current,
      { id: String(Date.now()), author: '@you', text, likes: 0 },
    ]);
    setCommentText('');
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }} edges={['top', 'bottom']}>
        {renderScreen()}

        <Modal
          visible={Boolean(commentItem)}
          transparent
          animationType="slide"
          onRequestClose={() => setCommentItem(null)}
        >
          <Pressable style={sheetStyles.backdrop} onPress={() => setCommentItem(null)} />
          <View style={sheetStyles.commentsSheet}>
            <View style={sheetStyles.handle} />
            <Text style={sheetStyles.sheetTitle}>
              {commentItem?.comments || '0'} comments
            </Text>
            <ScrollView style={sheetStyles.commentsList}>
              {comments.map((comment) => (
                <View key={comment.id} style={sheetStyles.commentRow}>
                  <View style={sheetStyles.commentAvatar}>
                    <Text style={sheetStyles.commentAvatarText}>
                      {comment.author.slice(1, 3).toUpperCase()}
                    </Text>
                  </View>
                  <View style={sheetStyles.commentBody}>
                    <Text style={sheetStyles.commentAuthor}>{comment.author}</Text>
                    <Text style={sheetStyles.commentText}>{comment.text}</Text>
                    <Text style={sheetStyles.commentMeta}>2h · Reply</Text>
                  </View>
                  <View style={sheetStyles.commentLike}>
                    <Text style={sheetStyles.commentHeart}>♡</Text>
                    <Text style={sheetStyles.commentLikeCount}>{comment.likes}</Text>
                  </View>
                </View>
              ))}
            </ScrollView>
            <View style={sheetStyles.commentInputRow}>
              <View style={sheetStyles.inputAvatar}>
                <Text style={sheetStyles.inputAvatarText}>YO</Text>
              </View>
              <TextInput
                value={commentText}
                onChangeText={setCommentText}
                placeholder="Add comment..."
                placeholderTextColor="#999"
                style={sheetStyles.commentInput}
                returnKeyType="send"
                onSubmitEditing={addComment}
              />
              <Pressable onPress={addComment}>
                <Text style={sheetStyles.sendButton}>Send</Text>
              </Pressable>
            </View>
          </View>
        </Modal>

        <Modal
          visible={Boolean(shareItem)}
          transparent
          animationType="slide"
          onRequestClose={() => setShareItem(null)}
        >
          <Pressable style={sheetStyles.backdrop} onPress={() => setShareItem(null)} />
          <View style={sheetStyles.shareSheet}>
            <View style={sheetStyles.handle} />
            <Text style={sheetStyles.shareTitle}>Share to</Text>
            <View style={sheetStyles.shareGrid}>
              {[
                ['Send', '↗'],
                ['WhatsApp', 'W'],
                ['Messages', '✉'],
                ['Copy link', '⌁'],
                ['Save', '☆'],
                ['Duet', '◫'],
              ].map(([label, icon]) => (
                <Pressable key={label} style={sheetStyles.shareItem}>
                  <View style={sheetStyles.shareIcon}>
                    <Text style={sheetStyles.shareIconText}>{icon}</Text>
                  </View>
                  <Text style={sheetStyles.shareLabel}>{label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const sheetStyles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.35)' },
  handle: { alignSelf: 'center', width: 36, height: 4, borderRadius: 2, backgroundColor: '#ddd', marginBottom: 12 },
  commentsSheet: { position: 'absolute', left: 0, right: 0, bottom: 0, height: '72%', borderTopLeftRadius: 16, borderTopRightRadius: 16, backgroundColor: '#fff', paddingTop: 10 },
  sheetTitle: { textAlign: 'center', color: '#111', fontWeight: '700', paddingBottom: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: '#ddd' },
  commentsList: { flex: 1, paddingHorizontal: 16 },
  commentRow: { flexDirection: 'row', paddingVertical: 12 },
  commentAvatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#fee2e2', alignItems: 'center', justifyContent: 'center' },
  commentAvatarText: { color: '#ef4444', fontWeight: '800', fontSize: 12 },
  commentBody: { flex: 1, paddingHorizontal: 10 },
  commentAuthor: { color: '#777', fontSize: 12, marginBottom: 3 },
  commentText: { color: '#111', fontSize: 14 },
  commentMeta: { color: '#888', fontSize: 11, marginTop: 5 },
  commentLike: { alignItems: 'center', paddingTop: 6 },
  commentHeart: { color: '#777', fontSize: 20 },
  commentLikeCount: { color: '#777', fontSize: 10 },
  commentInputRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#ddd' },
  inputAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#111', alignItems: 'center', justifyContent: 'center' },
  inputAvatarText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  commentInput: { flex: 1, height: 38, borderRadius: 19, backgroundColor: '#f2f2f2', marginHorizontal: 8, paddingHorizontal: 14, color: '#111' },
  sendButton: { color: '#fe2c55', fontWeight: '700' },
  shareSheet: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 280, borderTopLeftRadius: 16, borderTopRightRadius: 16, backgroundColor: '#fff', paddingTop: 10, paddingHorizontal: 12 },
  shareTitle: { textAlign: 'center', color: '#111', fontWeight: '700', marginBottom: 18 },
  shareGrid: { flexDirection: 'row', flexWrap: 'wrap' },
  shareItem: { width: '25%', alignItems: 'center', marginBottom: 18 },
  shareIcon: { width: 52, height: 52, borderRadius: 26, backgroundColor: '#f1f1f1', alignItems: 'center', justifyContent: 'center' },
  shareIconText: { color: '#111', fontSize: 20, fontWeight: '700' },
  shareLabel: { color: '#333', fontSize: 11, marginTop: 6 },
});