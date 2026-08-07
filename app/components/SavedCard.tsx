import { ArrowRight, Heart, Volume2 } from "lucide-react-native";
import { View,Text } from "react-native";

export default function SavedCard({saved}:any){
    return (
        <>
   

                <View>
                    <View className=" p-4 bg-white w-full rounded-3xl border mb-3 border-gray-300  gap-2">
                        <View className="flex flex-row gap-2 items-center">
                            <Text className="bg-green-100 text-green-700 px-3 py-1 rounded-full  text-[12px] font-semibold">{saved.from}</Text>
                            <Text className="text-">
                                <ArrowRight size={14} className="text-gray-500"></ArrowRight>
                            </Text>
                            <Text className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-[12px] font-semibold">{saved.to}</Text>
                            <View className="flex items-center justify-center flex-row gap-3">
                                <Text className="text-[11px] text-gray-500  p-3 bg-gray-100 rounded-full">
                                    <Volume2 size={17}></Volume2>

                                </Text>
                                <Text className="text-[11px] text-gray-500 p-3 bg-red-100 rounded-full">

                                    <Heart size={17} ></Heart>

                                </Text>

                            </View>

                        </View>
                        <View className="flex flex-col gap-1 ">
                            <Text className="text-[20px] font-semibold">{saved.text}</Text>
                            <Text className="text-[14px] text-gray-500">{saved.translated}</Text>
                        </View>
                        <View className="flex flex-row gap-5 items-center w-full">

                        </View>

                    </View>

                </View>

            

        </>
    )
}