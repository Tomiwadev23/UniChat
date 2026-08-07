import { router } from "expo-router";
import { Pressable, View, Text, TouchableOpacity } from "react-native";
import { openChat } from "../../services/dataService";

export default function AllUserCard({ chat }: any) {
    async function handleOpenChat(chatId: any) {
        await openChat(chat.id)
    }
    async function handleUserProfile() {

    }
    return (
        <>
            <Pressable
                onPress={() =>
                    router.push({
                        pathname: "/UserProfile",
                        params: {
                            user: JSON.stringify(chat)
                        }
                    })
                }
                android_ripple={{ color: "#e5e7eb" }}
                className="border-b border-gray-200 -z-20" style={{}}
            >
                {({ pressed }) => (
                    <View
                        className="flex-row items-center px-4 py-4"
                        style={{ zIndex: -900, backgroundColor: pressed ? "#f3f4f6" : "transparent" }}
                    >
                        <View className="w-12 h-12 rounded-full bg-green-500 mr-3" />
                        <View className="flex-1">
                            <Text className="font-semibold">{chat.username}</Text>

                        </View>
                        <TouchableOpacity className="bg-green-500 px-5 py-3 rounded-lg" onPress={() => { handleOpenChat(chat) }} style={{ zIndex: 200 }}>
                            <Text className="text- text-white">Message</Text>

                        </TouchableOpacity>
                    </View>
                )}
            </Pressable>


        </>
    )
}