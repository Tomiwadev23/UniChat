import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Audio, AVPlaybackStatus } from 'expo-av';
import { Play, Pause } from 'lucide-react-native';



const BAR_WIDTH = 4;
const GAP = 3;
const GREEN = '#25D366';
const GRAY = '#C7C7CC';

export default function VoiceNotePlayer({ uri }: { uri: string }) {
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMillis, setPositionMillis] = useState(0);
  const [durationMillis, setDurationMillis] = useState(0);
  const [waveformWidth, setWaveformWidth] = useState(0);

  // Load the audio file once when this component appears.
  useEffect(() => {
    let isMounted = true;

    (async () => {
      const { sound, status } = await Audio.Sound.createAsync(
        { uri },
        { shouldPlay: false },
        onStatusUpdate
      );
      if (!isMounted) {
        sound.unloadAsync();
        return;
      }
      soundRef.current = sound;
      if (status.isLoaded && status.durationMillis) {
        setDurationMillis(status.durationMillis);
      }
    })();

    function onStatusUpdate(status: AVPlaybackStatus) {
      if (!status.isLoaded) return;
      setPositionMillis(status.positionMillis || 0);
      if (status.durationMillis) setDurationMillis(status.durationMillis);
      setIsPlaying(status.isPlaying);
      // When it finishes, snap back to the start so pressing play again replays it.
      if (status.didJustFinish) {
        setIsPlaying(false);
        soundRef.current?.setPositionAsync(0);
      }
    }

    return () => {
      isMounted = false;
      soundRef.current?.unloadAsync();
      soundRef.current = null;
    };
  }, [uri]);

  async function togglePlayback() {
    const sound = soundRef.current;
    if (!sound) return;
    const status = await sound.getStatusAsync();
    if (!status.isLoaded) return;

    if (status.isPlaying) {
      await sound.pauseAsync();
    } else {
      // If it already finished, start over from the beginning.
      if (status.positionMillis >= (status.durationMillis || 0) - 100) {
        await sound.setPositionAsync(0);
      }
      await sound.playAsync();
    }
  }

  // How many bars fit in the space we're given, worked out from measured width.
  const barCount = Math.max(1, Math.floor(waveformWidth / (BAR_WIDTH + GAP)));

  // A pleasant-looking, stable waveform shape (not tied to real audio data,
  // just generated once so it doesn't reshuffle every render).
  const barHeights = useMemo(
    () => Array.from({ length: barCount }, () => 6 + Math.random() * 18),
    [barCount]
  );

  const progress = durationMillis > 0 ? positionMillis / durationMillis : 0;
  const filledCount = Math.floor(progress * barCount);

  // Show the current playback position while playing, otherwise the total length.
  const displayMillis = isPlaying || positionMillis > 0 ? positionMillis : durationMillis;

  return (
    <View style={styles.row}>
      <TouchableOpacity onPress={togglePlayback} style={styles.playButton}>
        {isPlaying ? <Pause size={16} color="#FFFFFF" /> : <Play size={16} color="#FFFFFF" />}
      </TouchableOpacity>

      <View
        style={styles.barsRow}
        onLayout={(e) => setWaveformWidth(e.nativeEvent.layout.width)}
      >
        {barHeights.map((height, i) => (
          <View
            key={i}
            style={{
              width: BAR_WIDTH,
              height,
              marginRight: GAP,
              borderRadius: BAR_WIDTH / 2,
              backgroundColor: i < filledCount ? GREEN : GRAY,
            }}
          />
        ))}
      </View>

      <Text style={styles.timeText}>{formatTime(displayMillis)}</Text>
    </View>
  );
}

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 10,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: GREEN,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  barsRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
  },
  timeText: {
    fontSize: 11,
    color: '#8E8E93',
    marginLeft: 8,
    width: 32,
  },
});
