import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { View, Text, ScrollView, Pressable } from "react-native";

export default function Recent() {
    return (
        <>
            <View className="w-full h-[100vh] bg-gray-50 px-5">
                <View className="bg-gray-50 w-full p py-5 flex flex-row items-center gap-3">
                    <Pressable onPress={()=>{
                        router.back()
                    }}>
                        <Text>
                            <ArrowLeft size={20}>

                            </ArrowLeft>
                        </Text>
                    </Pressable>


                    <Text className="font-bold text-[26px]">
                        Recent

                    </Text>
                </View>
                <View className=" flex-1 bg-gray-50 " style={{ paddingBottom: 22 }}>
                    <ScrollView className=" rounded-3xl">
                        <View className="h-fit border-gray-300" style={{ backgroundColor: 'white', width: '100%', }}>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>
                            <View className="border-b border-b-gray-300" style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', }}>
                                <View style={{ backgroundColor: '', display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 13, paddingHorizontal: 12, paddingVertical: 15 }}>
                                    <View className="bg-green-200 p-4 rounded-full" style={{ display: 'flex', justifyContent: 'center', alignContent: 'center' }}>
                                        <Text className="text-green-500 font-bold">EN</Text>
                                    </View>
                                    <View>
                                        <Text style={{ fontWeight: 'bold' }}>Good morning</Text>
                                        <Text className="text-gray-500" style={{ fontSize: 12 }}>E kaaro</Text>
                                    </View>
                                </View>

                                <View className="px-2" style={{ paddingHorizontal: 10 }}>
                                    <Text className="text-xs text-gray-500" style={{ fontSize: 11 }}>2m ago</Text>
                                </View>

                            </View>

                        </View>



                    </ScrollView>




                </View>

            </View>

        </>
    )
}