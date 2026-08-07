import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { Mic } from 'lucide-react-native';

// npx expo install expo-linear-gradient  (only needed for the skeleton file, not this one)

// Full-screen loader for things like app startup or waiting on auth.
// Signature move: instead of a generic spinner, two rings pulse outward from
// the mic logo like a sonar ping / voice wave — ties directly into this
// being a voice-translation app, rather than a borrowed loading pattern.

export default function FullScreenLoader({ label = 'Getting things ready' }: { label?: string }) {
  const ring1 = useRef(new Animated.Value(0)).current;
  const ring2 = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const makeRingAnimation = (value: Animated.Value, delay: number) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(value, {
            toValue: 1,
            duration: 1600,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: 0, // snap back instantly, ready for the next loop
            useNativeDriver: true,
          }),
        ])
      );

    const ring1Animation = makeRingAnimation(ring1, 0);
    const ring2Animation = makeRingAnimation(ring2, 800); // offset so rings don't overlap in sync

    const logoAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(logoScale, { toValue: 1.08, duration: 800, useNativeDriver: true }),
        Animated.timing(logoScale, { toValue: 1, duration: 800, useNativeDriver: true }),
      ])
    );

    ring1Animation.start();
    ring2Animation.start();
    logoAnimation.start();

    return () => {
      ring1Animation.stop();
      ring2Animation.stop();
      logoAnimation.stop();
    };
  }, []);

  // Each ring scales up from 1x to 2.4x while fading out — the "sonar ping" look.
  const ringStyle = (value: Animated.Value) => ({
    opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] }),
    transform: [
      { scale: value.interpolate({ inputRange: [0, 1], outputRange: [1, 2.4] }) },
    ],
  });

  return (
    <View style={styles.container}>
      <View style={styles.logoWrapper}>
        <Animated.View style={[styles.ring, ringStyle(ring1)]} />
        <Animated.View style={[styles.ring, ringStyle(ring2)]} />

        <Animated.View style={[styles.logoBox, { transform: [{ scale: logoScale }] }]}>
          <Mic size={28} color="#FFFFFF" />
        </Animated.View>
      </View>

      <Text style={styles.wordmark}>
        9ja<Text style={styles.wordmarkAccent}>Lingo</Text>
      </Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const RING_SIZE = 64;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  backgroundColor: 'white', // dark, 50% see-through
  },
  logoWrapper: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  ring: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 2,
    borderColor: '#22C55E',
  },
  logoBox: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: '#22C55E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  wordmarkAccent: {
    color: '#22C55E',
  },
  label: {
    marginTop: 6,
    fontSize: 13,
    color: '#9CA3AF',
  },
});
