import { Mic, Globe, Mail, MessageSquare, MessagesSquare } from "lucide-react-native";
import { useEffect, useState, useRef } from "react";
import { router } from "expo-router";
import { View, Text, Animated, TouchableOpacity } from "react-native";
import ThreeDotLoader from "../components/Threedots";
type Phase = "splash" | "onboarding"
export default function SplashOnboarding() {
    const [phase, setPhase] = useState<Phase>("splash")

    useEffect(() => {
        if (phase === "splash") {
            const timer = setTimeout(() => {
                setPhase("onboarding")
            }, 3000)
            return () => clearTimeout(timer)
        }
    }, [phase])


    if (phase === "splash") {
        return (
            <SplashScreen />
        )
    }

    return <OnboardingScreen />

}

export const SplashScreen = () => {
    return (
        <>

            <View className="bg-white w-full h-full flex-1 flex justify-center items-center">
                <View className="flex justify-center items-center flex-col gap-8">
                    <View className="bg-green-400 w-[100px] h-[100px] rounded-lg flex justify-center items-center ">
                        <Mic size={40} className="text-white" />
                    </View>
                    <View className="flex items-center gap-2">
                        <Text className="text-[40px] text-black font-semibold">9ja<Text className="text-green-500">Lingo</Text></Text>
                        <Text className="text-black text-lg w-[80%] text-center">Bridging Nigeria Language Through The Power Of Voice</Text>

                    </View>
                    <View>
                        <ThreeDotLoader color="black" />
                    </View>

                </View>

            </View>

        </>
    )
}



export const OnboardingScreen = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = [
        {
            title: "Speak & Translate Instantly",
            description: "Just tap the mic and start speaking .9jaLingo translate your voicein real time-no typing needed",
            emoji: Mic
        },
        {
            title: "4 Nigeria Languages",
            description: "Full support for English, Yoruba, Igbo, and Hausa — the four most spoken languages in Nigeria",
            emoji: Globe
        },
        {
            title: "Real Conversation",
            description: "Use Conversation Mode for two-way real-time translation between any two people speaking different languages.",
            emoji: MessagesSquare
        },
    ];

    const isLastSlide = currentSlide === slides.length - 1;
    const CurrentIcon = slides[currentSlide].emoji;
    return (
        <View className="flex-1 bg-white">
            <View className="flex-1 items-center justify-center px-8 gap-8 ">

                <View className="w-[100px] h-[100px] bg-green-500 flex rounded-lg justify-center items-center">
                    <CurrentIcon size={40} className="text-white" />

                </View>
                <View >
                    <Text className="text-3xl font-bold text-gray-900 text-center mb-3">
                        {slides[currentSlide].title}
                    </Text>
                    <Text className="text-lg font-semibold text-gray-500 text-center leading-6">
                        {slides[currentSlide].description}
                    </Text>
                </View>

            </View>

            <View className="flex-row justify-center gap-2 mb-8">
                {slides.map((_, i) => (
                    <View
                        key={i}
                        className={`h-2 rounded-full ${i === currentSlide
                            ? "w-6 bg-green-500"
                            : "w-2 bg-gray-300"
                            }`}
                    />
                ))}
            </View>

            <View className="px-6 pb-10">
                <TouchableOpacity
                    className="bg-green-500 py-3 rounded-2xl items-center"
                    onPress={() => {
                        if (isLastSlide) {
                            router.replace("/(auth)/login"); // go to login
                        } else {
                            setCurrentSlide(currentSlide + 1); // next slide
                        }
                    }}
                >
                    <Text className="text-white font-semibold text-base">
                        {isLastSlide ? "Get Started" : "Next"}
                    </Text>
                </TouchableOpacity>

                {!isLastSlide && (
                    <TouchableOpacity
                        className="items-center mt-4"
                        onPress={() => router.replace("/(auth)/login")}
                    >
                        <Text className="text-gray-400 text-sm">Skip</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}



