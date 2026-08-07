import { router } from "expo-router";
import { ArrowLeft, ArrowLeftRight, Bookmark, ChevronLeft, Copy, Share2, Volume2, X, Zap } from "lucide-react-native";
import React, { useEffect, useRef, useState } from "react";
import { View, Text, TextInput, Pressable, TouchableOpacity, Animated } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function TextTranslate() {
    const [input, setInput] = useState("");
    const [translated, setTranslated] = useState(false);
    const sourceLang = "ENGLISH"; // swap for your actual dynamic val
    const slideAnim = useRef(new Animated.Value(40)).current; // starts 40px below
    const fadeAnim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        if (translated) {
            Animated.parallel([
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 400,
                    useNativeDriver: true,
                }),
                Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 400,
                    useNativeDriver: true,
                }),
            ]).start();
        } else {
            // reset so it's ready to animate in again next time
            slideAnim.setValue(40);
            fadeAnim.setValue(0);
        }
    }, [translated]);



    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <View className=" px-5 flex flex-col gap-5 w-full h-[100vh] bg-gray-50">
                        <View className=" py-5 -500 w-full flex flex-row items-center  " style={{ gap: 80 }} >
                            <Pressable onPress={() => {
                                router.back()
                            }}>
                                <Text className="p-3 border-lg rounded-md bg-white">
                                    <ArrowLeft size={20}>
                                    </ArrowLeft>
                                </Text>
                            </Pressable>


                            <Text className="text-[20px] font-bold flex " style={{ alignSelf: 'center' }}>Text Translate</Text>
                        </View>
                        <View className="flex flex-row w-full  p- justify-evenly" style={{ justifyContent: 'space-between' }}>
                            <View className="bg-white px-5 py-2" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10 }}>
                                <View className="bg-green-500" style={{ borderRadius: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 7 }}>
                                    <Text style={{ fontSize: 12, fontWeight: '700', color: 'white' }}>EN</Text>
                                </View>
                                <Text className="font-semibold">English</Text>
                            </View>
                            <View className="flex items-center rounded-full justify-center p-3 bg-green-500 " style={{ backgroundColor: '' }}>
                                <ArrowLeftRight size={24} className="text-white"></ArrowLeftRight>
                            </View>

                            <View className="bg-white px-5 py-2" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10 }}>
                                <View className="bg-yellow-500" style={{ borderRadius: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 7 }}>
                                    <Text style={{ fontSize: 12, fontWeight: '700', color: 'white' }}>EN</Text>
                                </View>
                                <Text className="font-semibold">English</Text>
                            </View>

                        </View>
                        <View className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                            <View className="px-4 pt-4 ">
                                <Text className=" font-semibold text-green-500 py-2">
                                    English
                                </Text>

                                <TextInput
                                    className="w-full bg-transparent text-base font-medium text-black outline-none"
                                    multiline
                                    numberOfLines={4}
                                    maxLength={500}
                                    placeholder='type in english'
                                    placeholderTextColor="#9ca3af"
                                    value={input}
                                    onChangeText={(text) => {
                                        setInput(text);
                                        setTranslated(false);
                                    }}
                                />
                            </View>

                            <View className="flex-row items-center justify-between px-4 py-3 border-t border-t-gray-500 " >
                                <Text className="text- font-bold text-gray-400">{input.length}/500</Text>

                                <View className="flex-row gap-2">
                                    <Pressable className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center p-2">
                                        <Volume2 size={14} color="#9ca3af" />
                                    </Pressable>

                                    <Pressable
                                        onPress={() => setInput("")}
                                        className="w-8 h-8 rounded-full p-2 bg-gray-100 items-center justify-center"
                                    >
                                        <X size={14} color="#9ca3af" />
                                    </Pressable>
                                </View>
                            </View>


                        </View>
                        <TouchableOpacity
                            onPress={() => {
                                setTranslated((prev) => !prev)
                            }}
                            className="bg-green-500  py-3 rounded-2xl items-center flex  justify-center h-12 ">
                            <ArrowLeft size={20}></ArrowLeft>                            
                            <Text className="font-bold text-white text-[20px]">Translate</Text>
                        </TouchableOpacity>


                        {translated ? (
                            <Animated.View
                                style={{
                                    opacity: fadeAnim,
                                    transform: [{ translateY: slideAnim }],
                                }}
                                className=""
                            >

                                <View className="w-[100%] bg-green-500 border border-gray-300 rounded-3xl p-4 flex-col flex gap-2">
                                    <View className="w-full flex flex-row justify-between items-center">
                                        <Text className="text-white font-semibold text-[16px]">YORUBA</Text>
                                        <View className="flex flex-row gap-3">
                                            <Text className="bg-green-400 flex flex-row rounded-full p-2">
                                                <Volume2 size={17} className="text-white" />
                                            </Text>
                                            <Text className="bg-green-400 flex flex-row rounded-full p-2">
                                                <Copy size={17} className="text-white" />
                                            </Text>
                                            <Text className="bg-green-400 flex flex-row rounded-full p-2">
                                                <Share2 size={17} className="text-white" />
                                            </Text>
                                            <Text className="bg-green-400 flex flex-row rounded-full p-2">
                                                <Bookmark size={17} className="text-white" />
                                            </Text>
                                        </View>
                                    </View>
                                    <Text className="text-[20px] font-semibold text-white">
                                        hrhrohro hh rrrjrjrjjrj jrjrj jrjr lqjjo jpq;j ieriiorjworj
                                    </Text>
                                </View>
                            </Animated.View>
                        ) : (
                            <View />
                        )}





                    </View>
                </SafeAreaView>
            </SafeAreaProvider>

        </>
    )
}