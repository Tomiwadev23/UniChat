import { ArrowLeftRight, Bell, ChevronRight, Clock, Heart, Languages, MessageCircle } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { View, Text, StatusBar, ScrollView, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import VoiceWave from "../components/VoiceWave";
import { router } from "expo-router";
import { getCurrentUser } from "../../services/authService";
import { db } from "../../firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function Home() {
    const [username, setUsername] = useState('')
    useEffect (() => {
       async function fetchUserDoc (){
        const userId = getCurrentUser()?.uid ?? ''
        if(!userId) return

        const ref = doc(db,'Users',userId)
        const snapshot = await getDoc(ref)
        const usename = snapshot.data()
        setUsername(usename?.username )

        
       }

       fetchUserDoc()


    }

    );

  


    return (
        <>
            <View className="h-full w-screen  flex items-center justify-center">
                <SafeAreaProvider>
                    <SafeAreaView>
                        <ScrollView className=""style={{}}>
                            <View className=" bg-gray-50 w-screen h-screen  " style={{ paddingHorizontal: 20 }}>
                                <View style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 20, paddingHorizontal: 10 }}>
                                    <View>
                                        <Text className=" font-semibold text-gray-500 tracking-wider ">Welcome Back!</Text>
                                        <Text className="text-[20px] font-bold">{username}</Text>
                                    </View>
                                    <View className="flex flex-row gap-2 items-center">
                                        <View className=" flex items-center h-fit  justify-center rounded-full relative">
                                            <Pressable onPress={() => {
                                                router.push("/settngs")
                                            }}>
                                                <Bell size={24} className="text-gray-400"></Bell>

                                            </Pressable>
                                            <View className="bg-green-500 absolute right-0 w-2 h-2 rounded-full" style={{ right: 0, top: 0 }}>
                                            </View>
                                        </View>
                                        <Pressable onPress={() => {

                                            router.push("/profile")
                                        }}>
                                            <View className="p-4 flex justify-center items-center rounded-full bg-green-500" >
                                            </View>
                                        </Pressable>



                                    </View>
                                </View>
                                <View className="p-4 w-full rounded-3xl flex flex-col gap-3 bg-white border border-gray-300" style={{ marginHorizontal: 'auto' }}>
                                    <Text className="text-gray-500 font-semibold">Translate Between</Text>
                                    <View className="flex flex-row w-full  p- justify-evenly" style={{ justifyContent: 'space-between' }}>
                                        <View className="bg-gray-50 px-5 py-2" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10 }}>
                                            <View className="bg-green-500" style={{ borderRadius: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 7 }}>
                                                <Text style={{ fontSize: 12, fontWeight: '700', color: 'white' }}>EN</Text>
                                            </View>
                                            <Text className="font-semibold">English</Text>
                                        </View>
                                        <View className="flex items-center rounded-md justify-center p-2 bg-green-500 " style={{ backgroundColor: '' }}>
                                            <ArrowLeftRight size={26} className="text-white"></ArrowLeftRight>
                                        </View>

                                        <View className="bg-gray-50 px-5 py-2" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 10 }}>
                                            <View className="bg-yellow-500" style={{ borderRadius: 100, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 7 }}>
                                                <Text style={{ fontSize: 12, fontWeight: '700', color: 'white' }}>EN</Text>
                                            </View>
                                            <Text className="font-semibold">English</Text>
                                        </View>

                                    </View>

                                </View>
                                <View className="w-full " style={{ height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>

                                    <View className="flex flex-col items-center justify-center gap-8">
                                        <Text className="text-gray-500  font-semibold tracking-wide">Tap to start speak</Text>
                                        <Pressable onPress={() =>
                                            router.push("/speak")
                                        }>
                                            <VoiceWave />

                                        </Pressable>
                                    </View>

                                </View>

                                <View className="w-full mx-auto   flex-row gap-2 justify-between  overflow-hidden " style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Pressable onPress={() => {
                                        router.push("text")
                                    }}>
                                        <View className="flex flex-col items-center p-3 bg-white border border-gray-300 rounded-xl gap-2">
                                            <View className="p-3 bg-green-100 rounded-full flex items-center justify-center">
                                                <Languages size={24} className="text-green-500"></Languages>
                                            </View>
                                            <View>
                                                <Text className="text-gray-500 text-[12px]">Text</Text>
                                            </View>


                                        </View>
                                    </Pressable>

                                    <Pressable onPress={() => {
                                        router.push("chats")
                                    }}>
                                        <View className="flex flex-col items-center p-3 bg-white border border-gray-300 rounded-xl gap-2">
                                            <View className="p-3 bg-purple-100 rounded-full flex items-center justify-center">
                                                <MessageCircle size={24} className="text-purple-500"></MessageCircle>
                                            </View>
                                            <View>
                                                <Text className="text-gray-500 text-[12px]">Chats</Text>
                                            </View>



                                        </View>
                                    </Pressable>
                                    <Pressable onPress={() => {
                                        router.push("history")
                                    }}>
                                        <View className="flex flex-col items-center p-3 bg-white border border-gray-300 rounded-xl gap-2">
                                            <View className="p-3 bg-yellow-100 rounded-full flex items-center justify-center">
                                                <Clock size={24} className="text-yellow-500"></Clock>
                                            </View>
                                            <View>
                                                <Text className="text-gray-500 text-[12px]">History</Text>
                                            </View>



                                        </View>
                                    </Pressable>

                                    <Pressable onPress={() => {
                                        router.push("saved")
                                    }}>
                                        <View className="flex flex-col items-center p-3 bg-white border border-gray-300 rounded-xl gap-2">
                                            <View className="p-3 bg-red-100 rounded-full flex items-center justify-center">
                                                <Heart size={24} className="text-red-500"></Heart>
                                            </View>
                                            <View>
                                                <Text className="text-gray-500 text-[12px]">Saved</Text>
                                            </View>



                                        </View>
                                    </Pressable>


                                </View>
                                <View className="flex flex-col gap-5" style={{ gap: 15, marginTop: 17,paddingBottom:100 }}>
                                    <View className="flex flex-row justify-between  items-center px-2" style={{ justifyContent: 'space-between' }}>
                                        <Text style={{ fontWeight: 'bold', fontSize: 15 }}>Recent</Text>
                                        <Pressable onPress={() => {
                                            router.push("/Recent")
                                        }}>
                                            <Text className="text-[12px] flex items-center " style={{ color: 'green' }}>See All<ChevronRight size={16}></ChevronRight> </Text>

                                        </Pressable>
                                    </View>

                                    <View className="h-fit border border-gray-300" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Text className="text-green-500 font-bold">EN</Text>
                                                </View>
                                                <View>
                                                    <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                                    <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                                </View>
                                            </View>

                                            <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                                <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                            </View>

                                        </View>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Text className="text-green-500 font-bold">EN</Text>
                                                </View>
                                                <View>
                                                    <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                                    <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                                </View>
                                            </View>

                                            <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                                <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                            </View>

                                        </View>
                                        <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Text className="text-green-500 font-bold">EN</Text>
                                                </View>
                                                <View>
                                                    <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                                    <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                                </View>
                                            </View>

                                            <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                                <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                            </View>

                                        </View>

                                    </View>
                                </View>

                            </View>



                        </ScrollView>

                    </SafeAreaView>
                </SafeAreaProvider>
            </View>
        </>
    )
}