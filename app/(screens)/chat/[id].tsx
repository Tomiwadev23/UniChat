// app/(screens)/chat/[id].tsx
import { useLocalSearchParams, router } from "expo-router";
import { ArrowLeft, Check, CheckCheck, Mic, MoreVertical, Phone, Send, SendHorizonal, Video } from "lucide-react-native";
import { useEffect, useState, useRef } from "react";
import { FlatList, Pressable, Text, TextInput, View, Image, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import VoiceNoteWave from "../../components/VNW";
import VNplayback from "../../components/VNplayback";
import { collection, doc, getDoc, onSnapshot, orderBy, query, updateDoc } from "firebase/firestore";
import { db } from "../../../firebaseConfig";
import { getCurrentUser } from "../../../services/authService";
import { createChatId, sendMessage } from "../../../services/dataService";
import { translateText } from "../../../services/Tranlationservice";
import { speakText } from "../../../services/Speechservice";

// Placeholder — replace with real fetched messages later
const MESSAGES = [
    { id: "1", translated: 'bow lo shen lo', text: "Hey, how's it going?", fromMe: false },
    { id: "2", translated: 'wo lero pe alfia lo wa pelu gbogbo nko to n lo ni ilu ,nje o woa okay abi ki n wa si be ni', text: "All good,you? ", fromMe: true },
    { id: "3", translated: 'mo n she dada mo n ko sise lori apu yi ni', text: "Doing great, just working the app", fromMe: false },
];

export default function ChatScreen() {
    const { id, otherId } = useLocalSearchParams();
    const [input, setInput] = useState("");
    const [recording, setRecording] = useState(false)
    const [recordingPressed, setIsRecordingPressed] = useState(false)
    const [messages, setMessages] = useState<any[]>([])
    const [userProfile, setUserProfile] = useState<any>(null);
    const flatListRef = useRef<FlatList>(null)
    const currentUserId = getCurrentUser()?.uid;
    const [otherProfile, setotherProfile] = useState<any>(null);
    // const CHAT_INFO = {
    //     id: "1",
    //     username: "Ada Lovelace",
    //     image: null, // e.g. "https://example.com/avatar.jpg"
    //     isOnline: true,
    //     isTyping: false,
    // };
    async function handleSendMessage() {
        console.log('my language:', otherProfile?.language);
        console.log('recipient language:', userProfile?.language);
        console.log(input);
        try {
            await sendMessage(input, id, otherProfile?.language ?? '', userProfile?.language ?? '')
            setInput("")


        } catch (error) {
            console.log(error);


        }

    }

    useEffect(() => {
        if (!id) return;
        console.log('never knew', id);
        async function getChatMessages() {
            const messagesRef = collection(db, `Chats/${id}/Messages`);
            const q = query(messagesRef, orderBy('timestamp', 'asc'));

            const unSubcribeChat = onSnapshot(q, async snapshot => {

                const message = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setMessages(message)




                const currentUserId = getCurrentUser()?.uid

                const unreadMessages = snapshot.docs.filter(doc => {
                    const data = doc.data() as any;
                    return data.senderId !== currentUserId && data.isRead === false;
                });

                for (const msg of unreadMessages) {
                    const msgRef = doc(db, `Chats/${id}/Messages/${msg.id}`);
                    await updateDoc(msgRef, { isRead: true });
                }

            },

               (error) => {
                    // This was missing entirely before — silent failures like a denied
                    // query or missing index would never show up anywhere without this.
                    console.log('onSnapshot error:', error);
                }
            )
        }
        async function getUserDetails() {
            console.log(otherId, 'dddd');

            const ref = doc(db, 'Users', otherId as string)
            const snapshot = await getDoc(ref)
            if (snapshot.exists()) {
                const userData = snapshot.data()
                setUserProfile(userData)

            } else {
                console.log('no user found');

            }



        }
        async function getotherProfile() {
            const myUid = getCurrentUser()?.uid;
            if (!myUid) return;
            const ref = doc(db, 'Users', myUid);
            const snapshot = await getDoc(ref);
            if (snapshot.exists()) setotherProfile(snapshot.data());
        }
        getChatMessages()
        getUserDetails()
        getotherProfile()

    }, [id, otherId])
    useEffect(() => {
        if (messages.length > 0) {
            setTimeout(() => {
                scrollToBottom();
            }, 50);
        }
    }, [messages])



    function getInitials(name: string) {
        if (!name) return ''
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();
    }
    const [menuOpen, setMenuOpen] = useState(false);


    const message =
    {
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        name: 'tomwa',
        age: 30
    }
    const [mess, setMess] = useState('')


    const scrollToBottom = () => {
        flatListRef.current?.scrollToEnd({ animated: true });
    };

    async function handleTranslateAndSpeak(text: string) {
        // const translated = await translateText(text, 'fr'); // 'yo' = Yoruba
        // console.log(translated);
        // speakText(translated, 'yo-NG');
    }
    return (
        <SafeAreaView className="flex-1 bg-white">
            {menuOpen && (
                <Pressable
                    onPress={() => setMenuOpen(false)}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        zIndex: 100,
                        // above messages/input, below the menu's zIndex: 999
                    }}
                />
            )}
            <View className="flex-row items-center justify-between px-3 py-2 border-b border-gray-200 gap-2" style={{ zIndex: 999 }}>
                <View className="flex-row items-center gap-3 flex-1">
                    <Pressable onPress={() => router.back()}>
                        <ArrowLeft size={22} color="#1f2937" />
                    </Pressable>
                    <Pressable className="flex-row flex items-center gap-3  flex-1 " onPress={() => {
                        router.push({

                            pathname: '/UserProfile',
                            params: {
                                user: JSON.stringify(userProfile)

                            }
                        }


                        )
                    }}>
                        <View className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 items-center justify-center">
                            {userProfile?.photoUrl ? (
                                <Image source={{ uri: userProfile?.photoUrl }} className="w-full h-full" />
                            ) : (
                                <Text className="font-semibold text-lg text-gray-800">
                                    {getInitials(userProfile?.username)}
                                </Text>
                            )}
                        </View>

                        <View>
                            <Text className="font-semibold text-gray-900">{userProfile?.username}</Text>
                            <Text className="text-[13px] text-gray-500">
                                {userProfile?.isOnline ? "Online" : "Offline"}
                            </Text>
                        </View>
                    </Pressable>

                </View>

                <View className=" relative">
                    <View className="flex flex-row gap-3">
                        <Pressable>
                            <Phone size={20} color="#374151" />
                        </Pressable>
                        <Pressable>
                            <Video size={20} color="#374151" />
                        </Pressable>
                        <Pressable onPress={() => setMenuOpen((prev) => !prev)}>
                            <MoreVertical size={20} color="#374151" />
                        </Pressable>
                    </View>


                    {/* Popover menu */}
                    {menuOpen && (
                        <View className="absolute top-8 right-0 w-[00px]  bg-emerald-500 bg-white flex flex-col overflow-hidden  rounded-lg shadow-lg border border-gray-200 z-20" style={{ width: 150, top: 35, right: 1, zIndex: 500 }}>
                            <Pressable className=" w-full py-3 pl-5 flex justify- " onPress={() => {
                                router.push({
                                    pathname: "/UserProfile",
                                    params: {
                                        user: JSON.stringify(userProfile)
                                    }
                                })
                                setMenuOpen(false)

                            }}>
                                <Text className="text-gray-800">View Profile</Text>
                            </Pressable>
                            <Pressable className="w-full py-3 pl-5 flex ">
                                <Text className="text-gray-800">Block</Text>
                            </Pressable>
                            <Pressable className=" w-full py-3 pl-5 flex  ">
                                <Text className="text-gray-800">Clear Chat</Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            </View>

            {/* Messages */}

            {
                messages && messages.length > 0 ? (
                    <FlatList
                        ref={flatListRef}
                        data={messages}
                        keyExtractor={(item) => item.id}
                        contentContainerStyle={{ padding: 16, gap: 14 }}
                        className="bg-gray-50 h-[100vh] "
                        style={{ zIndex: -10 }}
                        ListFooterComponent={
                            userProfile?.isTyping ? (
                                <View className="flex-row gap-1 w-fit p-3 bg-gray-200 rounded-full self-start">
                                    <View className="w-2 h-2 rounded-full bg-gray-500" />
                                    <View className="w-2 h-2 rounded-full bg-gray-500" />
                                    <View className="w-2 h-2 rounded-full bg-gray-500" />
                                </View>
                            ) : null
                        }
                        renderItem={({ item }) => {
                            const fromMe = item.senderId === currentUserId;


                            return (

                                <View className={fromMe ? "items-end " : "items-start"}>


                                    <View
                                        className={` px-2 py-2  w-fit flex flex-col gap-2  rounded-xl ${fromMe
                                            ? "bg-green-500 rounded-br-none "
                                            : "bg-gray-200 rounded-bl-none"
                                            }`} style={{ maxWidth: 300 }}
                                    >
                                        {
                                            item.url && (
                                                <View className="w-full h-12 ">
                                                    <VNplayback uri={item.url}>

                                                    </VNplayback>

                                                </View>
                                            )
                                        }

                                        {item.text ? (
                                            <View className={`overflow-hidden flex flex-row rounded-md ${fromMe ? "bg-green-500" : "bg-gray-50 gap-1"}`} style={{ overflow: 'hidden' }}>
                                                <View className={`w-[5px] h-full ${fromMe ? "bg-transparent" : "bg-green-500"} `} style={{ width: 4 }}>

                                                </View>
                                                <Text className={` p-1 ${fromMe ? "text-white" : " text-black"}`}>{item.text}</Text>
                                            </View>
                                        ) : null}

                                        {!fromMe && item.translated ? (
                                            <Text className="mt-2 text-gray-700">
                                                {item.translated}
                                            </Text>
                                        ) : null}
                                        {!fromMe && item.translatedurl ? (
                                            <View className="w-full h-12">
                                                <VNplayback uri={item.translatedurl} />
                                            </View>
                                        ) : null}




                                    </View>




                                    <View className="flex-row items-center gap-1 mt-1">
                                        <Text className="text-xs text-gray-400">{item.time}</Text>
                                        {fromMe &&
                                            (item.isRead ? (
                                                <CheckCheck size={14} color="#3b82f6" />
                                            ) : (
                                                <Check size={14} color="#9ca3af" />
                                            ))}
                                    </View>
                                </View>
                            )
                        }}
                    />
                ) : (

                    <View className="flex-1 bg-gray-50 w-full justify-center items-center ">
                        <View className="justify-center flex items-center gap-5">
                            <View className="bg-gray-200 w-fit p-5 rounded-full flex justify-center items-center">
                                <Send className="text-gray-500"></Send>
                            </View>
                            <View>
                                <Text className="text-gray-500">Start a coverstion by sending a text</Text>
                            </View>
                        </View>


                    </View>
                )
            }





            {/* Input bar */}
            <View className="flex-row border-t-1 items-center gap-2 px-4 py-3 border-t-red-200" style={{ borderTopWidth: 1, borderTopColor: "#D1D5DB" }} >
                {
                    recording ? (
                        <VoiceNoteWave
                            onCancel={() => setRecording(false)}
                            onFinish={(result) => {
                                // result = { uri, durationMillis }
                                // save this as a message however you're storing messages
                                setRecording(false); // in case you don't already reset it elsewhere
                            }}
                        />


                    ) : (
                        <TextInput
                            value={input}
                            onChangeText={setInput}
                            placeholder="Type a message..."
                            className="flex-1 bg-gray-100 rounded-lg border border-gray-200 px-4 py-4 outline-none"
                        />
                    )
                }

                {
                    recording ? (
                        <Pressable onPress={() => {

                        }}>

                        </Pressable>

                    ) : (
                        <Pressable className="bg-green-500 p-3 rounded-full flex items-center justify-center"
                            onPress={() => {
                                if (input) {
                                    handleSendMessage()
                                    handleTranslateAndSpeak(input)
                                } else if (recording) {
                                    setRecording(false);
                                } else {
                                    setRecording(true);
                                }
                            }}

                        >
                            {
                                input ? (

                                    <SendHorizonal size={24} className="text-white"></SendHorizonal>
                                ) : (



                                    <Mic size={24} className="text-white"></Mic>



                                )
                            }
                        </Pressable>
                    )
                }



            </View>
        </SafeAreaView >
    );
}