import { ArrowRight, Copy, Forward, Volume2 } from "lucide-react-native";
import { View,Text } from "react-native";

export default function HistoryCard({text}:any){
    return(
        <>
        <View className=" p-4 bg-white w-full rounded-3xl border mb-3 border-gray-300  gap-2">
            <View className="flex flex-row gap-2 items-center">
                <Text className="bg-green-100 text-green-700 px-3 py-1 rounded-full  text-[12px] font-semibold">{text.from}</Text>
                <Text className="text-">
                 <ArrowRight size={14} className="text-gray-500"></ArrowRight>
                </Text>
                <Text className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-[12px] font-semibold">{text.to}</Text>
                <Text className="text-[11px] text-gray-500">{text.time}</Text>
            </View>
            <View className="flex flex-col gap-1 ">
                <Text className="text-[16px] font-semibold">{text.text}</Text>
                <Text className="text-[14px] text-gray-500">{text.translated}</Text>
            </View>
            <View className="flex flex-row gap-5 items-center w-full">
                <Text className="flex flex-row items-center gap-2 bg-gray-100 rounded-full p-1">
                    <Volume2 size={15} className="text-gray-500"></Volume2>
                    <Text className="text-[12px] text-gray-500">Play</Text>
                </Text>
                <Text className="flex flex-row items-center gap-2 bg-gray-100 rounded-full p-1">
                    <Copy size={15} className="text-gray-500"></Copy>
                    <Text className="text-[12px] text-gray-400">Copy</Text>
                </Text>
                 <Text className="flex flex-row items-center gap-2 bg-gray-100 rounded-full p-1">
                    <Forward size={15} className="text-gray-500"></Forward>
                    <Text className="text-[12px] text-gray-400">Share</Text>
                </Text>
            </View>
            
        </View>
        </>
    )
}