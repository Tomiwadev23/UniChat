import { router } from "expo-router";
import { ArrowLeft, Bell, BookOpen, ChevronLeft, ChevronRight, CircleQuestionMark, Download, Globe, KeyRound, Languages, LogOut, Shield, Sun, Trash, Trash2, Zap } from "lucide-react-native";
import { Pressable, View, Text, TouchableOpacity, Switch } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function Settings() {
    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <View className="bg-gray-50 w-full h-full px-5 flex flex-col gap-5">
                        <View className=" flex flex-row gap-5 items-center  py-3">
                            <Pressable onPress={() => {
                                router.back()
                            }}>
                                <ArrowLeft></ArrowLeft>

                            </Pressable>
                            <View>
                                <Text className="text-[26px] font-semibold ">Settings</Text>
                                <Text>
                                    Manage Your Account and Preferences
                                </Text>
                            </View>
                        </View>
                        <View className="flex flex-col gap-5">
                            <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>

                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <Sun size={20}></Sun>
                                        </View>
                                        <View>
                                            <Text className="text-black font-bold" style={{ fontSize: 16 }}>Dark Mode</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">
                                        <Switch></Switch>
                                    </View>



                                </View>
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
                                        <Switch></Switch>

                                    </View>



                                </View>



                            </View>

                            <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>

                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <Download size={20}></Download>
                                        </View>
                                        <View>
                                            <Text className="text-black font-bold" style={{ fontSize: 16 }}>Export Chat History</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">
                                    </View>



                                </View>
                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <Trash2 size={20} className="text-gray-600"></Trash2>
                                        </View>
                                        <View>
                                            <Text className="text-black font-bold" style={{ fontSize: 16 }}>Clear All Chat</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">

                                    </View>



                                </View>



                            </View>
                            <View className="h-fit border border-gray-300 px-1" style={{ backgroundColor: 'white', width: '100%', overflow: 'hidden', borderRadius: 20 }}>

                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-gray-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <KeyRound size={20}></KeyRound>
                                        </View>
                                        <View>
                                            <Text className="text-black font-bold" style={{ fontSize: 16 }}>Change Password</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">
                                    </View>



                                </View>
                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-red-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <LogOut size={20} className="text-red-500"></LogOut>
                                        </View>
                                        <View>
                                            <Text className="text-red-500 font-bold" style={{ fontSize: 16 }}>Sign Out</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">

                                    </View>



                                </View>
                                <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                    <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                        <View className="bg-red-100 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                            <Trash2 size={20} className="text-red-500"></Trash2>
                                        </View>
                                        <View>
                                            <Text className="text-red-500 font-bold" style={{ fontSize: 16 }}>Delete Account</Text>
                                        </View>
                                    </View>
                                    <View className="pr-2">

                                    </View>



                                </View>



                            </View>









                        </View>



                    </View>






                </SafeAreaView>
            </SafeAreaProvider>


        </>
    )

}