import React, { useState, useRef, useEffect, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Audio } from 'expo-av';
import { Trash2, Pause, Play, Send, SendHorizonal } from 'lucide-react-native';

// npx expo install expo-av lucide-react-native

// Layout:
// ┌─────────────────────────────┐
// │ 0:05   ▁▃▅▇▅▃▁▃▅▇▅▃▁ (fills)│  <- row 1: timer + waveform
// ├─────────────────────────────┤
// │ 🗑️        ⏸ Pause         ➤ │  <- row 2: delete | pause (wide) | send
// └─────────────────────────────┘
//
// How to use in your screen:
// {recording ? (
//   <VoiceNoteWave
//     onCancel={() => setRecording(false)}                 // trash pressed
//     onFinish={(result) => { saveNote(result); setRecording(false); }} // send pressed
//   />
// ) : (
//   <TextInput ... />
// )}

type FinishedRecording = {
    uri: string;
    durationMillis: number;
};

export default function VoiceNoteWave({
    onFinish,
    onCancel,
}: {
    onFinish?: (result: FinishedRecording) => void;
    onCancel?: () => void;
}) {
    const recordingRef = useRef<Audio.Recording | null>(null);
    const hasStoppedRef = useRef(false); // guards against stopping twice
    const [seconds, setSeconds] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Start recording once, when this component first appears on screen.
    useEffect(() => {
        let isMounted = true;

        async function start() {
            await Audio.requestPermissionsAsync();
            await Audio.setAudioModeAsync({
                allowsRecordingIOS: true,
                playsInSilentModeIOS: true,
            });

            const { recording } = await Audio.Recording.createAsync(
                Audio.RecordingOptionsPresets.HIGH_QUALITY
            );

            if (!isMounted) {
                await recording.stopAndUnloadAsync();
                return;
            }
            recordingRef.current = recording;
        }

        start();

        // Safety net: if this component gets removed some other way (e.g. you
        // navigate away) without pressing send/trash, still stop the mic.
        return () => {
            isMounted = false;
            if (hasStoppedRef.current) return;
            recordingRef.current?.stopAndUnloadAsync();
        };
    }, []);

    // Timer only ticks while not paused.
    useEffect(() => {
        if (isPaused) return;
        const interval = setInterval(() => setSeconds((prev) => prev + 1), 1000);
        return () => clearInterval(interval);
    }, [isPaused]);

    async function togglePause() {
        const recording = recordingRef.current;
        if (!recording) return;
        if (isPaused) {
            await recording.startAsync(); // resumes a paused recording
            setIsPaused(false);
        } else {
            await recording.pauseAsync();
            setIsPaused(true);
        }
    }

    // Trash button: stop and throw the audio away.
    async function handleCancel() {
        hasStoppedRef.current = true;
        const recording = recordingRef.current;
        if (recording) {
            await recording.stopAndUnloadAsync();
            recordingRef.current = null;
        }
        onCancel?.();
    }

    // Send button: stop, keep the audio, report it to the parent.
    async function handleSend() {
        hasStoppedRef.current = true;
        const recording = recordingRef.current;
        if (!recording) return;

        await recording.stopAndUnloadAsync();
        const uri = recording.getURI();
        recordingRef.current = null;

        if (uri && onFinish) {
            onFinish({ uri, durationMillis: seconds * 1000 });
        }
    }

    function formatTime(totalSeconds: number) {
        const minutes = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    return (
        <View style={styles.container}>
            {/* Row 1: timer + waveform, waveform stretches to fill remaining space */}
            <View style={styles.topRow}>
                <Text style={styles.timerText}>{formatTime(seconds)}</Text>
                <Waveform isPaused={isPaused} />
            </View>

            {/* Row 2: delete | pause (wide, centered) | send */}
            <View style={styles.bottomRow}>
                <TouchableOpacity onPress={handleCancel} hitSlop={8} style={styles.sideButton}>
                    <Trash2 size={20} color="#8E8E93" />
                </TouchableOpacity>

                <TouchableOpacity onPress={togglePause} style={styles.pauseButton}>
                    {isPaused ? (
                        <Play size={18} color="#FFFFFF" />
                    ) : (
                        <Pause size={18} color="#FFFFFF" />
                    )}
                    <Text style={styles.pauseText}>{isPaused ? 'Resume' : 'Pause'}</Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleSend} hitSlop={8} style={styles.sideButton}>
                    <View className="bg-green-500 p-2 rounded-full flex items-center justify-center" >
                        <SendHorizonal size={24} color="white" />

                    </View>
                </TouchableOpacity>
            </View>
        </View>
    );
}

// 5 bars that pulse up and down while recording, and freeze in place when paused.
function Waveform({ isPaused }: { isPaused: boolean }) {
    const [width, setWidth] = useState(0);
    const BAR_WIDTH = 4;
    const GAP = 3;
    const barCount = Math.max(1, Math.floor(width / (BAR_WIDTH + GAP)));

    // Give each bar a slightly random delay/speed/height ONCE, so the
    // waveform looks organic instead of every bar moving in lockstep.
    const barParams = useMemo(
        () =>
            Array.from({ length: barCount }, () => ({
                delay: Math.random() * 400,
                duration: 350 + Math.random() * 300,
                maxHeight: 14 + Math.random() * 16,
            })),
        [barCount]
    );

    return (
        <View
            style={styles.barsRow}
            onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        >
            {barParams.map((params, i) => (
                <Bar key={i} {...params} isPaused={isPaused} />
            ))}
        </View>
    );
}


function Bar({
    delay,
    duration,
    maxHeight,
    isPaused,
}: {
    delay: number;
    duration: number;
    maxHeight: number;
    isPaused: boolean;
}) {
    const heightValue = useRef(new Animated.Value(8)).current;
    const animationRef = useRef<Animated.CompositeAnimation | null>(null);

    useEffect(() => {
        if (isPaused) {
            animationRef.current?.stop();
            return;
        }
        const animation = Animated.loop(
            Animated.sequence([
                Animated.timing(heightValue, { toValue: maxHeight, duration, delay, useNativeDriver: false }),
                Animated.timing(heightValue, { toValue: 8, duration, useNativeDriver: false }),
            ])
        );
        animationRef.current = animation;
        animation.start();
        return () => animation.stop();
    }, [isPaused, delay, duration, maxHeight]);

    return <Animated.View style={[styles.bar, { height: heightValue }]} />;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        display: 'flex',
        flexDirection: "column",
        gap: 30
    },

    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    timerText: {
        fontSize: 13,
        color: '#3C3C43',
        marginRight: 8,
        width: 32,
    },
    barsRow: {
        flex: 1, // waveform takes all remaining space in row 1
        flexDirection: 'row',
        alignItems: 'center',
        height: 30,
        overflow: 'hidden'
    },
    bar: {
        width: 4,
        marginHorizontal: 2,
        borderRadius: 2,
        backgroundColor: '#25D366',
    },
    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    // Delete and send each get 1 share of the row.
    sideButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
    },
    // Pause gets 6 shares -> 6/8 = 75% of the row, exactly the "3/4" you wanted.
    pauseButton: {
        flex: 6,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#25D366',
        borderRadius: 20,
        paddingVertical: 8,
    },
    pauseText: {
        color: '#FFFFFF',
        fontSize: 14,
        marginLeft: 6,
    },
});
