import { router } from "expo-router";
import { ArrowLeft, Search } from "lucide-react-native";
import { Pressable, View, Text, TextInput, ScrollView, FlatList, TouchableOpacity } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AllUserCard from "./components/AllUserCard";
import { useEffect, useState } from "react";
import BottomModal from "./components/Bottommodal";
import { getAllUser, openChat } from "../services/dataService";
import { collection, getDocs, query, where } from "firebase/firestore";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { db } from "../firebaseConfig";

export default function AllUser() {
    const [wide, setWide] = useState(true)
    const [visible, setVisible] = useState(false);
    const [users, setUsers] = useState<any[]>([])
    const [recentSearch, setRecentSearch] = useState<any[]>([])
    const [result, setResult] = useState<any[]>([])
    const [input, setInput] = useState('')



    useEffect(() => {
        async function loadUsers() {
            const allUsers = await getAllUser();
            setUsers(allUsers)
        }
        loadUsers()
    }, [])
    useEffect(() => {
        async function loadRecentSearches() {
            const saved = await AsyncStorage.getItem('recentSearches');
            console.log('this is it', saved);

            if (saved) {
                setRecentSearch(JSON.parse(saved));
            }
        }

        loadRecentSearches();
    }, []);

    async function performSearch(term: string) {
        const searchTerm = term?.trim().toLowerCase();

        if (!searchTerm) {
            setResult([]);
            return;
        }

        try {
            const usersRef = collection(db, 'Users');
            const q = query(
                usersRef,
                where('usersearch', '>=', searchTerm),
                where('usersearch', '<=', searchTerm + '\uf8ff')
            );

            const querySnapshot = await getDocs(q);
            const results = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));

            setResult(results);
            await addRecentSearch(searchTerm);
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }

    function handleInput() {
        performSearch(input);
    }
    useEffect(() => {
        const timer = setTimeout(() => {
            performSearch(input);
        }, 300);

        return () => clearTimeout(timer);
    }, [input]);
    async function addRecentSearch(term: string) {
        if (recentSearch.includes(term)) return;

        const updated = [term, ...recentSearch].slice(0, 5);
        setRecentSearch(updated);
        await AsyncStorage.setItem('recentSearches', JSON.stringify(updated));
    }

    function handleRecentSearch(term: string) {
        setInput(term)

        const searchTerm = term
        console.log(term);
        performSearch(term);
    }
    async function handleChat(uid: any) {
        console.log(uid, 'good thing will happen');

        await openChat(uid)

    }

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <View className="bg-gray-50 w-full h-[100vh] border-b border-gray-300">
                        <View className="border-b border-b-gray-300 px-3 py-3 flex-row items-center gap-3">
                            <View className="flex flex-row items-center gap-5 ">
                                <Pressable onPress={() => router.back()} className="">
                                    <ArrowLeft size={22} color="#1f2937" />
                                </Pressable>




                            </View>
                            <View className=" flex flex-row relative items-center flex-1 ">
                                <Search size={16} className="absolute text-gray-500" style={{ top: 15, left: 10 }}></Search>
                                <Pressable className=" w-full flex-1 " onPress={() => {
                                    setVisible(true)
                                }}>
                                    <TextInput value={input} onChangeText={setInput} returnKeyType="send"
                                        onSubmitEditing={handleInput} className="bg-white w-full border  border-gray-300  rounded-full h-11 outline-none" placeholder="Search Translations..." style={{ paddingLeft: 30 }}>

                                    </TextInput>
                                </Pressable>


                            </View>



                        </View>
                        {
                            result.length === 0 && recentSearch.length > 0 ? (
                                <FlatList
                                    data={users}
                                    keyExtractor={(item) => item.id}
                                    renderItem={({ item }) => (
                                        <AllUserCard chat={item} />
                                    )}
                                />
                            ) : (
                                <View>
                                    {result.map((r) => {
                                        return (
                                            <Pressable
                                            key={r.id}
                                                onPress={() =>
                                                    router.push({
                                                        pathname: "/UserProfile",
                                                        params: {
                                                            user: JSON.stringify(r)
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
                                                            <Text className="font-semibold">{r.username}</Text>

                                                        </View>
                                                        <TouchableOpacity className="bg-green-500 px-5 py-3 rounded-lg" onPress={() => { handleChat(r.id) }} style={{ zIndex: 200 }}>
                                                            <Text className="text- text-white">Message</Text>

                                                        </TouchableOpacity>
                                                    </View>
                                                )}
                                            </Pressable>


                                        )

                                    })

                                    }
                                </View>

                            )

                        }




                        {/* <BottomModal visible={visible} onClose={() => setVisible(false)}>
                            <Text className="text-lg font-semibold mb-2">Sheet Title</Text>
                            <Text className="text-gray-600">Whatever content you want.</Text>
                        </BottomModal> */}


                    </View>

                </SafeAreaView>
            </SafeAreaProvider>

        </>
    )
}
