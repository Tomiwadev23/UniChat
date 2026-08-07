import { ArrowLeft, ArrowRight, Copy, Forward, Heart, Volume2 } from "lucide-react-native";
import { View, Text, FlatList, Pressable } from "react-native";
import SavedCard from "./components/SavedCard";
import React from "react";
import { router } from "expo-router";

export default function SavedPage() {
    return (
        <>
            <View className="w-full h-[100vh] p-5 bg-gray-50 flex flex-col gap-5">
                <View className="w-full flex flex-row items-center gap-5  ">
                    <Pressable onPress={()=>{
router.back()
                    }}>
                        <Text>

                            <ArrowLeft >

                            </ArrowLeft>
                        </Text>
                    </Pressable>

                    <View>
                        <Text className="text-[26px] font-bold">Saved</Text>
                        <Text className="text-[14px] text-gray-500 font-semibold">
                            5 saved Translation
                        </Text>
                    </View>

                </View>
                <FlatList
                    data={saved}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <SavedCard saved={item} />
                    )}
                />
            </View>



        </>
    )
}

export const saved = [
    {
        id: '1',
        from: 'English',
        to: 'Yoruba',
        saved: true,
        text: 'I love you',
        translated: 'Monifre'
    },
    {
        id: '2',
        from: 'English',
        to: 'Igbo',
        saved: true,
        text: 'How old are you',
        translated: 'yemu ego'
    },
    {
        id: '3',
        from: 'English',
        to: 'Hause',
        saved: true,
        text: 'How are you',
        translated: 'alabam musa'
    }
]