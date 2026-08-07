import { ArrowLeft, MessageCircle, ScrollText, Search } from "lucide-react-native";
import { SafeAreaView, TextInput, View, Text, ScrollView, FlatList, Pressable } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import HistoryCard from "../components/HIstoryCard";
import { router } from "expo-router";
import { useState } from "react";

export default function History() {
    const [tex, setTex] = useState('')
    return (
        <>
            <View className="bg-gray-50 w-full h-full">
                <SafeAreaProvider>
                    <SafeAreaView>
                        <View className="bg-gray-50 h-screen">
                            <View className="flex bg-gray-50 flex-col gap-11 px-5 py-5  border-b border-b-gray-300" style={{ gap: 15 }}>
                                <View className="flex flex-row items-center gap-2">
                                    <Pressable onPress={() => {
                                        router.back()
                                    }}>
                                        <ArrowLeft size={20}>

                                        </ArrowLeft>
                                    </Pressable>

                                    <Text className="text-[26px] font-semibold  ">
                                        History
                                    </Text>
                                </View>

                                <View className=" flex flex-row relative items-center ">
                                    <Search size={16} className="absolute text-gray-500" style={{ top: 15, left: 10 }}></Search>
                                    <TextInput className="bg-white w-full border  border-gray-300  rounded-full h-11" placeholder="Search Translations..." style={{ paddingLeft: 30 }}>

                                    </TextInput>

                                </View>

                            </View>
                            <View className="px-5 flex-1 " style={{marginTop:20}}>

                                {
                                    text ? (
                                        <FlatList
                                            data={text}
                                            keyExtractor={(item) => item.id}
                                            renderItem={({ item }) => (
                                                <HistoryCard text={item} />
                                            )}
                                            
                                        />
                                    ) : (
                                        <View className="bg-gray-50 justify-center items-center h-full flex-1   w-full  " style={{ flex: 1 }}>
                                            <View className=" items-center justify-center flex flex-col gap-3">
                                                <ScrollText size={30} ></ScrollText>
                                                <View className="justify-center flex items-center">
                                                    <Text className="text-lg text-gray-800">No History Yet</Text>
                                                    <Text className="text-sm text-gray-500">Your translations are saved here</Text>
                                                </View>

                                            </View>

                                        </View>


                                    )
                                }


                            </View>
                        </View>

                    </SafeAreaView>
                </SafeAreaProvider>

            </View>
        </>
    )
}

export const text = [
    {
        id: '1',
        from: 'English',
        to: 'yoruba',
        time: '2:30pm',
        text: 'Good Morning',
        translated: 'E kaaro'
    },
    {
        id: '2',
        from: 'English',
        to: 'yoruba',
        time: '2:40pm',
        text: ' Morning',
        translated: 'E kaaro'
    }
]

