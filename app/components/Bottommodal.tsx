import React, { useEffect, useRef } from 'react';
import { Modal, View, Pressable, Animated, StyleSheet, Dimensions } from 'react-native';

const SCREEN_HEIGHT = Dimensions.get('window').height;

// Usage:
// const [visible, setVisible] = useState(false);
//
// <BottomModal visible={visible} onClose={() => setVisible(false)}>
//   <Text>Whatever content you want inside the sheet</Text>
// </BottomModal>

export default function BottomModal({
  visible,
  onClose,
  children,
}: {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  // translateY: 0 = fully on screen, SCREEN_HEIGHT = pushed fully off the bottom.
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      // Animate IN: slide up + fade backdrop in, at the same time.
      Animated.parallel([
        Animated.timing(translateY, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  // Animate OUT, then actually hide the Modal once the animation finishes.
  function handleClose() {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose(); // only unmounts the Modal after the slide-down finishes
    });
  }

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={handleClose}>
      {/* Tapping the dark backdrop closes the sheet, same "tap outside" pattern as before */}
      <Pressable style={styles.backdropWrapper} onPress={handleClose}>
        <Animated.View style={[styles.backdrop, { opacity: backdropOpacity }]} />
      </Pressable>

      {/* The sheet itself. Wrapped in its own Pressable-less View so taps
          inside it don't bubble up and trigger the backdrop's close. */}
      <Animated.View style={[styles.sheet, { transform: [{ translateY }] }]}>
        <View style={styles.handle} />
        {children}
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropWrapper: {
    ...StyleSheet.absoluteFillObject,
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
    alignSelf: 'center',
    marginBottom: 16,
  },
});
