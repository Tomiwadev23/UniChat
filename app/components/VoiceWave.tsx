import { Mic } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

export default function VoiceWave() {
    const wave1 = useRef(new Animated.Value(0)).current;
    const wave2 = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const createWave = (animatedValue: Animated.Value, delay: number) => {
            return Animated.loop(
                Animated.sequence([
                    Animated.delay(delay),
                    Animated.timing(animatedValue, {
                        toValue: 1,
                        duration: 1800,
                        useNativeDriver: true,
                    }),
                    Animated.timing(animatedValue, {
                        toValue: 0,
                        duration: 0, // instantly reset for next loop
                        useNativeDriver: true,
                    }),
                ])
            );
        };

        const anim1 = createWave(wave1, 0);
        const anim2 = createWave(wave2, 900); // starts halfway through wave1's cycle

        anim1.start();
        anim2.start();

        return () => {
            anim1.stop();
            anim2.stop();
        };
    }, []);

    const waveStyle = (animatedValue: Animated.Value) => ({
        position: "absolute" as const,
        width: 100,
        height: 100,
        borderRadius: 100,
        backgroundColor: "#22C55E",
        opacity: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0.4, 0],
        }),
        transform: [
            {
                scale: animatedValue.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.8],
                }),
            },
        ],
    });

    return (

        
        <View style={{ width: 100, height: 100, justifyContent: "center", alignItems: "center" }}>
            <Animated.View style={waveStyle(wave1)} />
            <Animated.View style={waveStyle(wave2)} />
            <View
                className="rounded-full bg-green-500 flex items-center justify-center"
                style={{ borderRadius: 100, width: 100, height: 100 }}
            >
                <Mic size={28} className="text-white"></Mic>

            </View>
        </View>
    );
}