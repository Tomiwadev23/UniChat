import { router, useLocalSearchParams } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { ArrowLeft, Ban, BrushCleaning, Clock, Globe, Languages, MessageCircle, Phone, SendHorizontal, ThumbsDown, Users, Zap } from "lucide-react-native";
import React, { useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Pressable } from "react-native";
import { db } from "../firebaseConfig";

export default function UserProfile() {
    const { user } = useLocalSearchParams()
    console.log(user);
    const userData = JSON.parse(user as string);
    console.log(userData);
    const createdDate = new Date(userData.createdAt.seconds * 1000);

    console.log(createdDate);



    useEffect(() => {
        // handleUserProfile()
    })
    // async function handleUserProfile() {
    //     setTimeout(async () => {
    //         const ref = doc(db, "User", userProfileid as string)

    //         const query = await getDoc(ref)

    //         console.log("Exists:", query.exists())
    //         console.log("Data:", query.data())
    //     },2000)

    // }

    return (
        <>
            <View className="px-5 py-10 w-full h-full bg-gray-50">
                <Pressable onPress={() => router.back()} className=" fixed  " style={{ top: 24 }} >
                    <ArrowLeft size={22} color="#1f2937" />
                </Pressable>

                <ScrollView>
                    <View className=" gap-5 pb-20">
                        <View className=" w-full flex items-center justify-center py-10 gap-1">
                            <View className=" rounded-full w-28 h-28 bg-green-500">

                            </View>
                            <View className="flex items-center gap-1">
                                <Text className="text-[20px] font-semibold">{userData.username}</Text>
                                <Text className="text-gray-400 text-[12px]">{userData.email}</Text>

                            </View>
                        </View>


                        <View className=" w-full  flex flex-row justify-between items-center ">
                            <TouchableOpacity className="flex flex-col justify-center gap-2 items-center rounded-lg  w-1/2 p-3">
                                <Text className="bg-white p-5 rounded-full border border-gray-300">
                                    <SendHorizontal className="text-gray-500"></SendHorizontal>

                                </Text>
                                <Text className="text-gray-500 text-[16px]">Message</Text>



                            </TouchableOpacity>
                            <TouchableOpacity className="flex flex-col justify-center gap-2 items-center rounded-lg w-1/2 p-3">
                                <Text className="bg-white border border-gray-300 p-5 rounded-full">
                                    <Phone className="text-gray-500"></Phone>

                                </Text>
                                <Text className="text-gray-500 text-[16px]">Call</Text>



                            </TouchableOpacity>

                        </View>

                        <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-gray-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <MessageCircle size={20} className="text-gray-500"></MessageCircle>
                                    </View>
                                    <View>
                                        <Text className="text-[20px]" style={{ fontWeight: 'bold', }}>0</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>Messages</Text>
                                    </View>
                                </View>



                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-gray-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Users size={20} className="text-gray-500"></Users>
                                    </View>
                                    <View>
                                        <Text className="text-[20px]" style={{ fontWeight: 'bold', }}>4</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>Chats</Text>
                                    </View>
                                </View>



                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-gray-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Clock size={20} className="text-gray-500"></Clock>
                                    </View>
                                    <View>
                                        <Text className="text-[18px]" style={{ fontWeight: 'bold', }}>{new Date(userData.createdAt.seconds * 1000) .toDateString()}</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>Joined</Text>
                                    </View>
                                </View>



                            </View>

                        </View>
                        <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-red-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Ban size={20} className="text-red-500"></Ban>
                                    </View>
                                    <View>
                                        <Text className="text-red-500" style={{ fontSize: 12 }}>Block User</Text>
                                    </View>
                                </View>



                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-red-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <BrushCleaning size={20} className="text-red-500"></BrushCleaning>
                                    </View>
                                    <View>
                                        <Text className="text-red-500" style={{ fontSize: 12 }}>Clear Chat</Text>
                                    </View>
                                </View>



                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-red-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <ThumbsDown size={20} className="text-red-500"></ThumbsDown>
                                    </View>
                                    <View>
                                        <Text className="text-red-500" style={{ fontSize: 12 }}>Report User</Text>
                                    </View>
                                </View>



                            </View>

                        </View>





                    </View>
                </ScrollView>
            </View>

        </>
    )
}