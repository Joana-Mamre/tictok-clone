import React, { useEffect, useState } from 'react';
import { View, Text, Dimensions, Pressable, StyleSheet } from 'react-native';
import { useVideoPlayer, VideoView } from 'expo-video';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    height: SCREEN_HEIGHT,
    width: '100%',
    backgroundColor: '#000',
  },
  pauseIcon: {
    position: 'absolute',
    alignSelf: 'center',
    top: '43%',
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  pauseIconText: {
    color: '#fff',
    fontSize: 32,
  },
  muteButton: {
    position: 'absolute',
    top: 58,
    right: 14,
    zIndex: 20,
  },
  muteIcon: {
    fontSize: 20,
  },
  actionRail: {
    position: 'absolute',
    right: 10,
    bottom: 76,
    alignItems: 'center',
  },
  avatarWrap: {
    alignItems: 'center',
    marginBottom: 17,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#fff',
    fontWeight: '800',
  },
  followBadge: {
    position: 'absolute',
    bottom: -9,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#fe2c55',
    alignItems: 'center',
    justifyContent: 'center',
  },
  followBadgeText: {
    color: '#fff',
    fontSize: 13,
    lineHeight: 15,
  },
  action: {
    alignItems: 'center',
    marginBottom: 13,
  },
  actionIcon: {
    color: '#fff',
    fontSize: 34,
    lineHeight: 38,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  actionIconLiked: {
    color: '#fe2c55',
  },
  actionCount: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  record: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#252525',
    borderWidth: 8,
    borderColor: '#111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordIcon: {
    color: '#fff',
    fontSize: 12,
  },
  caption: {
    position: 'absolute',
    left: 12,
    right: 72,
    bottom: 76,
  },
  author: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 5,
  },
  description: {
    color: '#fff',
    fontSize: 14,
    marginBottom: 7,
  },
  music: {
    color: '#fff',
    fontSize: 12,
  },
});

export default function VideoItem({ item, isActive, onOpenComments, onOpenShare }) {
  const [liked, setLiked] = useState(false);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const player = useVideoPlayer(item.uri, (p) => {
    p.loop = true;
    p.muted = true;
  });

  // Defensive: if this component instance gets recycled with a new item
  useEffect(() => {
    player.replace(item.uri);
  }, [item.uri, player]);

  useEffect(() => {
    if (isActive && !paused) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive, paused, player]);

  return (
    <View style={styles.container}>
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={() => setPaused((current) => !current)}
      >
        <VideoView
          player={player}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          nativeControls={false}
          surfaceType="textureView"
        />
      </Pressable>

      {paused && isActive && (
        <View style={styles.pauseIcon} pointerEvents="none">
          <Text style={styles.pauseIconText}>▶</Text>
        </View>
      )}

      <Pressable
        style={styles.muteButton}
        onPress={() => {
          const nextMuted = !muted;
          setMuted(nextMuted);
          // eslint-disable-next-line react-hooks/immutability -- expo-video exposes mute through this player property.
          player.muted = nextMuted;
        }}
      >
        <Text style={styles.muteIcon}>{muted ? '🔇' : '🔊'}</Text>
      </Pressable>

      <View style={styles.actionRail}>
        <View style={styles.avatarWrap}>
          <View style={[styles.avatar, { backgroundColor: item.avatarColor }]}>
            <Text style={styles.avatarText}>{item.author?.slice(1, 3).toUpperCase()}</Text>
          </View>
          <View style={styles.followBadge}>
            <Text style={styles.followBadgeText}>＋</Text>
          </View>
        </View>

        <Pressable style={styles.action} onPress={() => setLiked((current) => !current)}>
          <Text style={[styles.actionIcon, liked && styles.actionIconLiked]}>
            {liked ? '♥' : '♡'}
          </Text>
          <Text style={styles.actionCount}>{liked ? 'Liked' : item.likes}</Text>
        </Pressable>

        <Pressable style={styles.action} onPress={() => onOpenComments(item)}>
          <Text style={styles.actionIcon}>◯</Text>
          <Text style={styles.actionCount}>{item.comments}</Text>
        </Pressable>

        <Pressable style={styles.action} onPress={() => onOpenShare(item)}>
          <Text style={styles.actionIcon}>↗</Text>
          <Text style={styles.actionCount}>{item.shares}</Text>
        </Pressable>

        <View style={styles.record}>
          <Text style={styles.recordIcon}>♫</Text>
        </View>
      </View>

      <View style={styles.caption}>
        <Text style={styles.author}>{item.author}</Text>
        <Text style={styles.description}>{item.description}</Text>
        <Text style={styles.music}>♫  {item.music}</Text>
      </View>
    </View>
  );
}