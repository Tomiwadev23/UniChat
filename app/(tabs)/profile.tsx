import { Globe, Languages, Zap, Settings, Bell, Shield, CircleQuestionMark, BookOpen, LogOut, ChevronRight, Camera, ArrowLeft } from "lucide-react-native";
import { View, Text, ScrollView, TouchableOpacity, Image, TouchableHighlight, Pressable, } from "react-native";
import { CustomButton } from "../components/CustomButton";
import { router } from "expo-router";
import { getCurrentUser, logOut } from "../../services/authService";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebaseConfig";
import FullScreenLoader from "../components/FullScreenLoader";

export default function Profile() {
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        // setProfileEmail(getCurrentUser()?.email ?? '');
        const userUId = getCurrentUser()?.uid
        handleUserDetails(userUId)
        console.log(userUId, 'beat it');

    }, [])
    async function handleUserDetails(userUId: any) {
        console.log(userUId, 'get');

        const ref = doc(db, 'Users', userUId)
        const query = await getDoc(ref)
        console.log(query.data(), 'some');
        setProfile(query.data())

    }

    async function handleSignOut() {
        await logOut()
        setLoading(true)
    }

    function getInitials(name: string) {
        if (!name) return ''
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
    }
    return (
        <>


            {
                loading ? (
                    <FullScreenLoader />

                ) : (
                    <View className="px-5  w-full h-full bg-gray-50">
                        <View className="flex flex-row items-center gap-2 py-5 ">
                            <Pressable onPress={() => {
                                router.back()
                            }}>
                                <ArrowLeft size={20}>

                                </ArrowLeft>
                            </Pressable>
                            <Text className="text-[26px] font-semibold ">
                                Profile
                            </Text>

                        </View>

                        <ScrollView>
                            <View className=" gap-5 pb-20">
                                <View className=" w-full flex items-center justify-center py-10 gap-1">
                                    <View className=" rounded-full w-28 h-28 bg-gray-200 relative flex justify-center items-center">
                                        <View className="bg-green-500 p-2 rounded-full absolute" style={{ bottom: 5, right: 0 }}>
                                            <Camera size={20} color="white">

                                            </Camera>


                                        </View>
                                        {profile?.photoUrl ? (
                                            <Image source={{ uri: profile?.photoUrl }} className="w-full h-full" />
                                        ) : (
                                            <Text className="font-semibold text-[30px] text-gray-800">
                                                {getInitials(profile?.username)}
                                            </Text>
                                        )}

                                    </View>
                                    <View className="flex items-center gap-1">
                                        <Text className="text-[20px] font-semibold">{profile?.username}</Text>
                                        <Text className="text-gray-400 text-[12px]">{profile?.email}</Text>

                                    </View>
                                </View>

                                <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>
                                    <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                        <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                            <View className="bg-blue-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                <Languages size={20} className="text-blue-600"></Languages>
                                            </View>
                                            <View>
                                                <Text className="text-[20px]" style={{ fontWeight: 'bold', }}>0</Text>
                                                <Text className="text-gray-500" style={{ fontSize: 12 }}>Translations</Text>
                                            </View>
                                        </View>



                                    </View>
                                    <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                        <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                            <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                <Globe size={20} className="text-green-600"></Globe>
                                            </View>
                                            <View>
                                                <Text className="text-[20px]" style={{ fontWeight: 'bold', }}>4</Text>
                                                <Text className="text-gray-500" style={{ fontSize: 12 }}>Languages</Text>
                                            </View>
                                        </View>



                                    </View>
                                    <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                        <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                            <View className="bg-yellow-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                <Zap size={20} className="text-yellow-600"></Zap>
                                            </View>
                                            <View>
                                                <Text className="text-[20px]" style={{ fontWeight: 'bold', }}>28</Text>
                                                <Text className="text-gray-500" style={{ fontSize: 12 }}>days streaks</Text>
                                            </View>
                                        </View>



                                    </View>

                                </View>

                                <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>
                                    <Pressable onPress={() => {
                                        router.push("/settngs")
                                    }}>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Settings size={20} className="text-gray-600"></Settings>
                                                </View>
                                                <View>
                                                    <Text className="text-black font-bold" style={{ fontSize: 16 }}>Settings</Text>
                                                </View>
                                            </View>
                                            <View className="pr-2">
                                                <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                            </View>



                                        </View>
                                    </Pressable>
                                    <Pressable onPress={() => {
                                        router.push("/settngs")
                                    }}>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Globe size={20} className="text-gray-600"></Globe>
                                                </View>
                                                <View>
                                                    <Text className="text-black font-bold" style={{ fontSize: 16 }}>Language Preferences</Text>
                                                </View>
                                            </View>
                                            <View className="pr-2">
                                                <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                            </View>



                                        </View>
                                    </Pressable>
                                    <Pressable onPress={() => {
                                        router.push("/settngs")
                                    }}>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Bell size={20} className="text-gray-600"></Bell>
                                                </View>
                                                <View>
                                                    <Text className="text-black font-bold" style={{ fontSize: 16 }}>Notifications</Text>
                                                </View>
                                            </View>
                                            <View className="pr-2">
                                                <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                            </View>



                                        </View>
                                    </Pressable>


                                    <Pressable onPress={() => {
                                        router.push("/settngs")
                                    }}>
                                        <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <Shield size={20} className="text-gray-600"></Shield>
                                                </View>
                                                <View>
                                                    <Text className="text-black font-bold" style={{ fontSize: 16 }}>Privacy & Security</Text>
                                                </View>
                                            </View>
                                            <View className="pr-2">
                                                <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                            </View>



                                        </View>
                                    </Pressable>

                                    <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                        <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                            <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                <CircleQuestionMark size={20} className="text-gray-600"></CircleQuestionMark>
                                            </View>
                                            <View>
                                                <Text className="text-black font-bold" style={{ fontSize: 16 }}>Help & Support</Text>
                                            </View>
                                        </View>
                                        <View className="pr-2">
                                            <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                        </View>



                                    </View>

                                    <TouchableOpacity>
                                        <View className="border-b  border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                            <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                                <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                                    <BookOpen size={20} className="text-gray-600"></BookOpen>
                                                </View>
                                                <View>
                                                    <Text className="text-black font-bold" style={{ fontSize: 16 }}>About 9jaLingo</Text>
                                                </View>
                                            </View>
                                            <View className="pr-2">
                                                <ChevronRight size={17} className="text-gray-500"></ChevronRight>
                                            </View>




                                        </View>
                                    </TouchableOpacity>



                                </View>
                                <TouchableOpacity onPress={handleSignOut} className="bg-red-100 border border-red-300 flex flex-row gap-2 items-center justify-center rounded-lg p-3">
                                    <LogOut size={20} className="text-red-500"></LogOut>
                                    <Text className="text-[16px] font-bold text-red-500">Sign Out</Text>
                                </TouchableOpacity>



                            </View>
                        </ScrollView>
                    </View>

                )
            }
        </>
    )
}