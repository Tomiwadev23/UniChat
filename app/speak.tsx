import { ArrowLeftRight, ChevronLeft, Copy, Mic, RefreshCcw, Share2, Volume2, Bookmark } from "lucide-react-native";
import { View, Text, Pressable, Animated } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import VoiceWave from "./components/VoiceWave";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import ListeningWave from "./components/ListeningWave";
import Translated from "./components/Translated";

export default function Speak() {
    const [speak, setSpeak] = useState(true)
    const [translated, setTranslated] = useState(false)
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


    // useEffect(()=>{
    //     if(speak === false){


    //     }

    // },[speak])


    return (
        <>
            <View>
                <SafeAreaProvider>
                    <SafeAreaView>
                        <View className=" flex  justify-center bg-gray-50 h-[100vh] w-full px-5">
                            <View className="bg- fixed left-0 right-0 top-0 flex items-center justify-between  py-5 px-5 flex-row">
                                <Pressable onPress={() => router.back()}>
                                    <Text className="bg-white p-3 rounded-lg flex items-center justify-between">
                                        <ChevronLeft className="text-black">

                                        </ChevronLeft>
                                    </Text>
                                </Pressable>

                                <View className="flex flex-row  bg-white items-center gap-3 p-3 rounded-lg">
                                    <Text className="font-bold">Yoruba</Text>
                                    <Text><ArrowLeftRight size={16} className="text-green-500"></ArrowLeftRight></Text>
                                    <Text className="font-bold">Igbo</Text>
                                </View>
                                <Text className="bg-white p-3 rounded-lg flex items-center justify-between">
                                    <RefreshCcw className="text-gray-600"></RefreshCcw>
                                </Text>

                            </View>
                            <View className="gap-10 ">
                                {
                                    speak ? (
                                        <View className="self-center  w-full flex flex-col gap-10 items-center justify-center">

                                            <View className="px-8 py-3 rounded-full  w-fit h-fit border border-gray-300 ">
                                                {
                                                    translated ? (<Text className="text-gray-500 font-semibold">Translated</Text>) : (<Text className="text-gray-500 font-semibold">Tap to speak</Text>)

                                                }


                                            </View>
                                            <Pressable onPress={() => {
                                                setSpeak(false)
                                                console.log(speak);


                                            }}>
                                                <VoiceWave />
                                            </Pressable>

                                        </View>
                                    ) : (

                                        <View>
                                            {
                                                translated ? (
                                                    <View className="self-center  w-full flex flex-col gap-10 items-center justify-center">

                                                        <View className="px-8 py-3 rounded-full  w-fit h-fit border border-gray-300 ">
                                                            <Text className="text-gray-500 font-semibold">Translated</Text>


                                                        </View>
                                                        <Pressable onPress={() => {
                                                            setTranslated(false)
                                                            setSpeak(true)
                                                            console.log(speak);


                                                        }}>
                                                            <Translated/>
                                                        </Pressable>

                                                    </View>
                                                ) : (
                                                    <View className="self-center  w-full flex flex-col gap-10 items-center justify-center">

                                                        <View className="px-8 py-3 rounded-full  w-fit h-fit border border-gray-300 ">
                                                            <Text className="text-gray-500 font-semibold">Listening...</Text>


                                                        </View>
                                                        <Pressable onPress={() => {
                                                            setTranslated(true)
                                                            console.log(speak);


                                                        }}>
                                                            <ListeningWave />
                                                        </Pressable>

                                                    </View>

                                                )


                                            }


                                        </View>




                                    )
                                }

                                {translated ? (
                                    <Animated.View
                                        style={{
                                            opacity: fadeAnim,
                                            transform: [{ translateY: slideAnim }],
                                        }}
                                        className=""
                                    >
                                        <View className=" flex flex-col gap-5">
                                            <View className="w-[100%] bg-white border border-gray-300 rounded-3xl p-4 flex-col flex gap-2">
                                                <View className="w-full flex flex-row justify-between items-center">
                                                    <Text className="text-green-500 font-semibold text-[16px]">ENGLISH</Text>
                                                    <Text className="bg-gray-100 rounded-full p-2">
                                                        <Volume2 size={15} className="text-gray-500" />
                                                    </Text>
                                                </View>
                                                <Text className="text-[20px] font-semibold text-black">
                                                    hrhrohro hh rrrjrjrjjrj jrjrj jrjr lqjjo jpq;j ieriiorjworj
                                                </Text>
                                            </View>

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
                                                    </View>
                                                </View>
                                                <Text className="text-[20px] font-semibold text-white">
                                                    hrhrohro hh rrrjrjrjjrj jrjrj jrjr lqjjo jpq;j ieriiorjworj
                                                </Text>
                                            </View>

                                        </View>
                                    </Animated.View>
                                ) : (
                                    <View />
                                )}

                            </View>
                            {
                                translated ? (
                                    <View className="px-5 fixed gap-2   w-full   flex flex-row justify-between" style={{ bottom: 50, right: 0, left: 0 }}>
                                        <View className="bg-white border border-gray-300 w-1/2 py-4 px-8 justify-center rounded-xl flex flex-row gap-3 items-center">
                                            <Text><Share2 size={20} className=""></Share2></Text>
                                            <Text className=" text-[18px] font-semibold">Share</Text>
                                        </View>
                                        <View className="bg-white border border-gray-300 w-1/2 py-4 px-8 justify-center rounded-xl flex flex-row gap-3 items-center">
                                            <Text><Bookmark size={20} className=" font-semibold"></Bookmark></Text>
                                            <Text className=" text-[18px] font-semibold">Save</Text>
                                        </View>

                                    </View>
                                ) : (
                                    <View></View>
                                )
                            }




                        </View>


                    </SafeAreaView>
                </SafeAreaProvider>

            </View>
        </>
    )
}