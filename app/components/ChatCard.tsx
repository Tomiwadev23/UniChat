import { router } from "expo-router";
import { Pressable, Text, View, Image } from "react-native";
import { openChat } from "../../services/dataService";
import { formatChatTime } from "../utils/formatTime";
export default function ChatCard({ chat }: any) {
    async function handleChats() {
        await openChat(chat.uid)
        console.log('boy', chat.uid);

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
        <Pressable
            onPress={handleChats}
            android_ripple={{ color: "#e5e7eb" }}
            className="border- border-gray-200 -z-20" style={{}}
        >
            {({ pressed }) => (
                <View
                    className="flex-row items-center px-4 py-4"
                    style={{ zIndex: -900, backgroundColor: pressed ? "#f3f4f6" : "transparent" }}
                >
                    <View className="w-12 h-12 rounded-full flex justify-center items-center bg-gray-200 mr-3 relative" >
                        <View className="bg-green-500 rounded-full p-1 absolute" style={{ bottom: 2, right: 2 }}>
                            <Text></Text>
                        </View>
                        {chat?.photoUrl ? (
                            <Image source={{ uri: chat?.photoUrl }} className="w-full h-full" />
                        ) : (
                            <Text className="font-semibold text-[20px] text-gray-800">
                                {getInitials(chat?.username)}
                            </Text>
                        )}
                    </View>
                    <View className="flex-1">
                        <Text className="font-semibold">{chat.username}</Text>
                        <Text className="text-gray-500" numberOfLines={1}>
                            {chat.lastMessage}
                        </Text>
                    </View>
                    <View className="flex flex-col justify-between items-center gap-2 ">
                        <Text className="text-xs text-green-500">{formatChatTime(chat.updatedAt)}</Text>
                        <View className="bg-green-500 rounded-full px-2 py-1 flex items-center justify-center">
                            <Text className="text-[12px] text-white">2</Text>
                        </View>
                    </View>

                </View>
            )}
        </Pressable>
    );
}