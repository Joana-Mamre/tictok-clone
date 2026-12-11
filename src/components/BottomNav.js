import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

export default function BottomNav({ active, onNavigate, dark = false }) {
  const items = [
    ['Home', '⌂'],
    ['Discover', '⌕'],
    ['Friends', '♙'],
    ['Create', '＋'],
    ['Inbox', '▢'],
    ['Profile', '●'],
  ];

  return (
    <View style={[styles.nav, dark && styles.darkNav]}>
      {items.map(([label, icon]) => {
        const isActive = active === label;
        return (
          <Pressable key={label} style={styles.item} onPress={() => onNavigate(label)}>
            {label === 'Create' ? (
              <View style={styles.create}>
                <Text style={styles.createIcon}>{icon}</Text>
              </View>
            ) : (
              <Text style={[styles.icon, isActive && styles.activeIcon]}>{icon}</Text>
            )}
            <Text style={[styles.label, isActive && styles.activeLabel]}>{label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  nav: {
    height: 64,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#ddd',
  },
  darkNav: {
    backgroundColor: '#000',
    borderTopColor: 'rgba(255,255,255,0.12)',
  },
  item: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    color: '#111',
    fontSize: 21,
    lineHeight: 25,
  },
  activeIcon: {
    color: '#fe2c55',
  },
  label: {
    color: '#777',
    fontSize: 9,
  },
  activeLabel: {
    color: '#111',
    fontWeight: '700',
  },
  create: {
    width: 43,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111',
    borderLeftWidth: 3,
    borderLeftColor: '#25f4ee',
    borderRightWidth: 3,
    borderRightColor: '#fe2c55',
  },
  createIcon: {
    color: '#fff',
    fontSize: 22,
    lineHeight: 24,
  },
});
