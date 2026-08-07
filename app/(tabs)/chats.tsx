import { Bot, EllipsisVertical, LogOut, MessageCircle, Search, UserPlus } from "lucide-react-native";
import { View, Text, ScrollView, FlatList, TextInput, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import ChatCard from "../components/ChatCard";
import { useEffect, useState } from "react";
import { router } from "expo-router";
import { loadUserChats } from "../../services/dataService";
import { getCurrentUser } from "../../services/authService";
import ChatListSkeleton from "../components/ChatListskeleton";

export default function Chats() {
    const [chats, setChats] = useState<any[] | null>(null)
    useEffect(() => {
        
        const uid = getCurrentUser()?.uid;
        if (!uid) return;
                console.log(uid,'daysss');


        const unsubscribe = loadUserChats(uid, (chats) => {
            setChats(chats);
        });
        // console.log(messages,'carrrrry');

        return () => unsubscribe();

    }, []);
    const [menuOpen, setMenuOpen] = useState(false);

    


    return (
        <>

            <View>

                <SafeAreaProvider>
                    <SafeAreaView>
                        {menuOpen && (
                            <Pressable
                                onPress={() => setMenuOpen(false)}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    right: 0,
                                    bottom: 0,
                                    zIndex: 50,

                                    // above messages/input, below the menu's zIndex: 999
                                }}
                            />
                        )}
                        <View className="h-[100vh] w-full bg-gray-50 flex flex-col" >

                            <View className=" h-32  bg-white-50 w-full  border-b fixed left-0 right-0 top-0 border-b-gray-300 flex gap-5 py-5 px-3 z-20" style={{ zIndex: 999 }}>
                                <View className="flex flex-row items-center justify-between">
                                    <Text className="text-[26px] font-semibold ">
                                        All Chats
                                    </Text>
                                    <View className="flex flex-row gap-2 text-gray-500">
                                        <Pressable onPress={() => {
                                            router.push('AllUser')
                                        }}>
                                            <UserPlus size={24}></UserPlus>


                                        </Pressable>
                                        {/* <Search size={24}></Search> */}
                                        <Pressable onPress={() => {
                                            setMenuOpen((prev) => !prev)
                                        }}>
                                            <EllipsisVertical size={24}></EllipsisVertical>

                                        </Pressable>


                                    </View>
                                </View>
                                <Pressable onPress={() => {
                                    router.push('/searchpages')
                                }}>
                                    <View className=" flex flex-row relative items-center ">
                                        <Search size={16} className="absolute text-gray-500" style={{ top: 15, left: 10 }}></Search>
                                        <TextInput className="bg-white w-full border outline-none  border-gray-300  rounded-full h-11" placeholder="Search Translations..." style={{ paddingLeft: 30 }}>

                                        </TextInput>

                                    </View>

                                </Pressable>


                                {menuOpen && (
                                    <View className="absolute top-20 right-0 px-2 w-[00px] py-2  bg-emerald-500 bg-white flex flex-col overflow-hidden  rounded-lg shadow-lg border border-gray-200 z-20" style={{ width: 150, top: 60, right: 10, zIndex: 1000 }}>
                                        <Pressable className=" w-full py-3 pl-2 flex justify- " onPress={() => {

                                            router.push('/profile')

                                        }}>
                                            <Text className="text-gray-800">Profile</Text>
                                        </Pressable>
                                        <Pressable className="w-full py-3 pl-2  flex ">
                                            <Text className="text-gray-800">Settings</Text>
                                        </Pressable>
                                        <Pressable className=" w-full py-3 flex pl-2  ">
                                            <Text className="text-gray-800">Notification</Text>
                                        </Pressable>
                                        <Pressable className=" bg-red-100 rounded-md w-full py-3  pl-5 flex items-center flex-row  gap-2  ">
                                            <Text>
                                                <LogOut size={20} className="text-red-500">

                                                </LogOut>
                                            </Text>
                                            <Text className="text-red-500">Sign Out</Text>
                                        </Pressable>
                                    </View>
                                )}
                            </View>
                            <View className="mt-[130px] flex-1 ">
                                <View className="p-8 h-fit w-fit bg-green-500 rounded-full flex items-center justify-center bottom-28 fixed right-5">
                                    <Bot size={24} className="text-white fixed ">

                                    </Bot>
                                </View>

                                {
                                    chats ? (

                                        chats.length === null ? (

                                            <View className="bg-gray-50 justify-center items-center h-full flex-1  w-full  " style={{ flex: 1 }}>
                                                <View className=" items-center justify-center flex flex-col gap-3">
                                                    <MessageCircle className="w-16 h-16" ></MessageCircle>
                                                    <View className="justify-center flex items-center">
                                                        <Text className="text-lg text-gray-800">No Chats Yet</Text>
                                                        <Text className="text-sm text-gray-500">Start A new Conversation by finding friends</Text>
                                                    </View>

                                                </View>

                                            </View>
                                        ) : (
                                            <ScrollView>
                                                <FlatList
                                                    data={chats}
                                                    keyExtractor={(item) => item.id}
                                                    renderItem={({ item }) => (
                                                        <ChatCard chat={item} />
                                                    )}
                                                />
                                            </ScrollView>


                                        )

                                    ) : (
                                        <ChatListSkeleton />

                                    )
                                }




                            </View >


                        </View>
                    </SafeAreaView>
                </SafeAreaProvider>

            </View>
        </>
    )
}
