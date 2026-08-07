import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

// npx expo install expo-linear-gradient

// Skeleton placeholder shown INSIDE a list while chats/users are loading —
// shaped like the real rows (avatar circle + two text lines), so the moment
// real data arrives, nothing visually jumps or reflows.

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function ChatListSkeleton({ rows = 10 }: { rows?: number }) {
  return (
    <View>
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonRow key={i} />
      ))}
    </View>
  );
}

function SkeletonRow() {
  const shimmerX = useRef(new Animated.Value(-SCREEN_WIDTH)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(shimmerX, {
        toValue: SCREEN_WIDTH,
        duration: 1200,
        useNativeDriver: true,
      })
    );
    animation.start();
    return () => animation.stop();
  }, []);

  return (
    <View style={styles.row}>
      <View style={styles.avatar} />

      <View style={styles.textColumn}>
        <View style={[styles.bar, { width: '45%' }]} />
        <View style={[styles.bar, { width: '70%', marginTop: 8 }]} />
      </View>

      {/* The shimmer sweep: a semi-transparent gradient streak that slides
          left to right across the whole row, overlapping the gray shapes
          above it to create the "light passing over" effect. */}
      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFillObject, { transform: [{ translateX: shimmerX }] }]}
      >
        <LinearGradient
          colors={['transparent', 'rgba(255,255,255,0.6)', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFillObject}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    overflow: 'hidden', // keeps the shimmer streak clipped to each row
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E5E7EB',
    marginRight: 12,
  },
  textColumn: {
    flex: 1,
  },
  bar: {
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E5E7EB',
  },
});
