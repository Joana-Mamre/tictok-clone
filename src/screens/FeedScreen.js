import React, { useState, useCallback } from 'react';
import { View, Text, Pressable, StyleSheet, Dimensions } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import VideoItem from '../components/VideoItem';
import { MOCK_VIDEOS } from '../data/mockVideos';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const VIEWABILITY_CONFIG = {
itemVisiblePercentThreshold: 50,
};

export default function FeedScreen({ onNavigate, onOpenComments, onOpenShare }) {
const [activeIndex, setActiveIndex] = useState(0);
const [tab, setTab] = useState('Following');

const onViewableItemsChanged = useCallback(
    ({ viewableItems }) => {
if (viewableItems.length > 0) {
        const first = viewableItems[0];
        if (first.index != null) setActiveIndex(first.index);
}
    },
    []
);

const renderItem = useCallback(
    ({ item, index }) => (
<VideoItem
        key={item.id}
        item={item}
        isActive={index === activeIndex}
        onOpenComments={onOpenComments}
        onOpenShare={onOpenShare}
/>
    ),
    [activeIndex, onOpenComments, onOpenShare]
);

return (
    <View style={styles.container}>
<View style={styles.feedTabs}>
        {['Following', 'For You'].map((label) => (
<Pressable
            key={label}
            onPress={() => setTab(label)}
            style={({ pressed }) => [styles.feedTab, pressed && styles.pressed]}
          >
            <Text style={[styles.feedTabText, tab === label && styles.feedTabTextActive]}>
              {label}
            </Text>
            {tab === label && <View style={styles.feedTabIndicator} />}
          </Pressable>
        ))}
      </View>

      <FlashList
        data={MOCK_VIDEOS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        estimatedItemSize={SCREEN_HEIGHT}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={VIEWABILITY_CONFIG}
        initialNumToRender={1}
        maxToRenderPerBatch={3}
        windowSize={3}
      />

      <View style={styles.bottomNav}>
        {[
          ['Home', '⌂'],
          ['Discover', '⌕'],
          ['Friends', '♙'],
          ['Create', '＋'],
          ['Inbox', '▢'],
          ['Profile', '●'],
        ].map(([label, icon], index) => (
          <Pressable key={label} style={styles.navItem} onPress={() => onNavigate(label)}>
            {index === 3 ? (
              <View style={styles.createButton}>
                <Text style={styles.createIcon}>{icon}</Text>
              </View>
            ) : (
              <Text style={[styles.navIcon, label === 'Home' && styles.navIconActive]}>{icon}</Text>
            )}
            <Text style={[styles.navLabel, label === 'Home' && styles.navLabelActive]}>{label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  feedTabs: {
    position: 'absolute',
    top: 12,
    left: 0,
    right: 0,
    zIndex: 10,
    height: 44,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  feedTab: {
    minWidth: 82,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  feedTabText: {
    color: 'rgba(255,255,255,0.72)',
    fontSize: 15,
    fontWeight: '700',
  },
  feedTabTextActive: {
    color: '#fff',
  },
  feedTabIndicator: {
    width: 24,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#fff',
    marginTop: 6,
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 64,
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.82)',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  navItem: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    color: '#fff',
    fontSize: 21,
    lineHeight: 25,
  },
  navIconActive: {
    fontWeight: '800',
  },
  navLabel: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 9,
  },
  navLabelActive: {
    color: '#fff',
  },
  createButton: {
    width: 43,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderLeftWidth: 3,
    borderLeftColor: '#25f4ee',
    borderRightWidth: 3,
    borderRightColor: '#fe2c55',
  },
  createIcon: {
    color: '#111',
    fontSize: 22,
    lineHeight: 24,
  },
});