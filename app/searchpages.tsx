import { ArrowLeft, Search } from "lucide-react-native";
import { useEffect, useState } from "react";
import { Pressable, TextInput, View, Text, Image } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { formatChatTime } from "./utils/formatTime";
import { router } from "expo-router";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { openChat } from "../services/dataService";
import { getCurrentUser } from "../services/authService";

export default function SearchPage() {
    const [recentSearch, setRecentSearch] = useState<any[]>([])
    const [result, setResult] = useState<any[]>([])
    const [input, setInput] = useState('')
    const [chatPartnerIds, setChatPartnerIds] = useState<Set<string>>(new Set());


    function getInitials(name: string) {
        if (!name) return ''
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
    }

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
    const allResults = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Only keep users you've actually chatted with before.
    const filteredResults = allResults.filter((user) => chatPartnerIds.has(user.id));

    setResult(filteredResults);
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
    useEffect(() => {
  async function loadChatPartners() {
    const currentUid = getCurrentUser()?.uid;
    if (!currentUid) return;

    const chatsRef = collection(db, 'Chats');
    const q = query(chatsRef, where('users', 'array-contains', currentUid));
    const snapshot = await getDocs(q);

    const partnerIds = new Set<string>();
    snapshot.docs.forEach((docSnap) => {
      const chat = docSnap.data();
      const otherUid = chat.users.find((id: string) => id !== currentUid);
      if (otherUid) partnerIds.add(otherUid);
    });

    setChatPartnerIds(partnerIds);
  }

  loadChatPartners();
}, []);

    return (
        <>
            <SafeAreaProvider>
                <SafeAreaView>
                    <View className=" flex flex-col h-screen w-screen px-5 bg-gray-50">
                        <View className="flex py-2 flex-row items-center gap-2 bg-red-00  justify-between">
                            <Pressable className=" " onPress={() => {
                                router.back()
                            }}>
                                <ArrowLeft size={25}>

                                </ArrowLeft>

                            </Pressable>

                            <View className=" flex flex-row relative items-center flex-1 ">
                                <Search size={16} className="absolute text-gray-500" style={{ top: 15, left: 10 }}></Search>
                                <TextInput value={input} onChangeText={setInput}
                                    returnKeyType="send"
                                    onSubmitEditing={handleInput}

                                    className="bg-white w-full border outline-none  border-gray-300  rounded-full h-11" placeholder="Search Translations..." style={{ paddingLeft: 30 }}>

                                </TextInput>

                            </View>

                        </View>
                        <View className="flex-1 bg-gray-50 ">
                            {
                                result.length === 0 && recentSearch.length > 0 ? (
                                    <View className="bg w-full h-fit flex flex-col gap ">
                                        <Text className=" font-semibold lg:text-[px] mb-3 dark:text-gray-200 text-black" style={{ fontSize: 17 }}>Recent Searches</Text>
                                        {
                                            recentSearch.map((rs: string, index: number) => {
                                                return (
                                                    <Pressable
                                                        onPress={() => {
                                                            handleRecentSearch(rs)
                                                        }}
                                                        key={index}
                                                        android_ripple={{ color: "#e5e7eb" }}
                                                        className="border-b border-gray-200 -z-20  mb- " style={{}}
                                                    >
                                                        {({ pressed }) => (
                                                            <View
                                                                className="flex-row items-center  px-3 py-5 bg-green-500 w-full"
                                                                style={{ zIndex: -900, backgroundColor: pressed ? "#f3f4f6" : "transparent" }}
                                                            >

                                                                <Text className="font-semibold">{rs}</Text>



                                                            </View>
                                                        )}
                                                    </Pressable>

                                                )

                                            })
                                        }


                                    </View>
                                ) : (
                                    <View>
                                        {
                                            result.map((r) => {
                                                return (
                                                    < Pressable
                                                        onPress={() => {
                                                            handleChat(r.id)
                                                        }}
                                                        key={r?.id}
                                                        android_ripple={{ color: "#e5e7eb" }}
                                                        className="border-b border-gray-200 -z-20" style={{}}
                                                    >
                                                        {({ pressed }) => (
                                                            <View

                                                                className="flex-row items-center  py-4"
                                                                style={{ zIndex: -900, backgroundColor: pressed ? "#f3f4f6" : "transparent" }}
                                                            >
                                                                <View className="w-12 h-12 rounded-full flex justify-center items-center bg-gray-200 mr-3 relative" >
                                                                    <View className="bg-green-500 rounded-full p-1 absolute" style={{ bottom: 2, right: 2 }}>
                                                                        <Text></Text>
                                                                    </View>
                                                                    {r?.photoUrl ? (
                                                                        <Image source={{ uri: r?.photoUrl }} className="w-full h-full" />
                                                                    ) : (
                                                                        <Text className="font-semibold text-[20px] text-gray-800">
                                                                            {getInitials(r?.username)}
                                                                        </Text>
                                                                    )}
                                                                </View>
                                                                <View className="flex-1">
                                                                    <Text className="font-semibold">{r?.username}</Text>
                                                                    <Text className="text-gray-500" numberOfLines={1}>
                                                                        {r?.lastMessage}
                                                                    </Text>
                                                                </View>
                                                                <View className="flex flex-col justify-between items-center gap-2 ">
                                                                    <Text className="text-xs text-green-500">{formatChatTime(r?.updatedAt)}</Text>

                                                                </View>

                                                            </View>
                                                        )}
                                                    </Pressable>

                                                )
                                            })

                                        }



                                    </View>

                                )
                            }


                        </View>
                    </View>




                </SafeAreaView>
            </SafeAreaProvider >

        </>
    )
}