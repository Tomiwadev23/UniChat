// components/ListeningWave.tsx
import { useEffect, useRef } from "react";
import { Animated, View } from "react-native";

export default function ListeningWave() {
    const ring1 = useRef(new Animated.Value(0)).current;
    const ring2 = useRef(new Animated.Value(0)).current;
    const ring3 = useRef(new Animated.Value(0)).current;

    const bar1 = useRef(new Animated.Value(0.4)).current;
    const bar2 = useRef(new Animated.Value(0.8)).current;
    const bar3 = useRef(new Animated.Value(0.5)).current;
    const bar4 = useRef(new Animated.Value(0.9)).current;

    useEffect(() => {
        const createRing = (value: Animated.Value, delay: number) =>
            Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(value, {
                        toValue: 1,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(value, {
                        toValue: 0,
                        duration: 0,
                        useNativeDriver: true,
                    }),
                ])
            );

        const createBar = (value: Animated.Value) =>
            Animated.loop(
                Animated.sequence([
                    Animated.timing(value, {
                        toValue: Math.random() * 0.6 + 0.4, // random height 0.4–1
                        duration: 300 + Math.random() * 200,
                        useNativeDriver: false, // height can't use native driver
                    }),
                    Animated.timing(value, {
                        toValue: Math.random() * 0.5 + 0.2,
                        duration: 300 + Math.random() * 200,
                        useNativeDriver: false,
                    }),
                ])
            );

        const anims = [
            createRing(ring1, 0),
            createRing(ring2, 650),
            createRing(ring3, 1300),
            createBar(bar1),
            createBar(bar2),
            createBar(bar3),
            createBar(bar4),
        ];

        anims.forEach((a) => a.start());
        return () => anims.forEach((a) => a.stop());
    }, []);

    const ringStyle = (value: Animated.Value) => ({
        position: "absolute" as const,
        width: 100,
        height: 100,
        borderRadius: 100,
        borderWidth: 2,
        borderColor: "#ef4444", // red-500
        backgroundColor: "transparent", // outline only, not filled
        opacity: value.interpolate({
            inputRange: [0, 1],
            outputRange: [0.6, 0],
        }),
        transform: [
            {
                scale: value.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.9],
                }),
            },
        ],
    });

    return (
        <View style={{ width: 100, height: 100, justifyContent: "center", alignItems: "center" }}>
            <Animated.View style={ringStyle(ring1)} />
            <Animated.View style={ringStyle(ring2)} />
            <Animated.View style={ringStyle(ring3)} />

            <View
                className="rounded-full bg-red-500 items-center justify-center"
                style={{ borderRadius: 100, width: 100, height: 100 }}
            >
                <View style={{ flexDirection: "row", alignItems: "center", gap: 4, height: 30 }}>
                    {[bar1, bar2, bar3, bar4].map((bar, i) => (
                        <Animated.View
                            key={i}
                            style={{
                                width: 4,
                                borderRadius: 2,
                                backgroundColor: "white",
                                height: bar.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [4, 26],
                                }),
                            }}
                        />
                    ))}
                </View>
            </View>
        </View>
    );
}