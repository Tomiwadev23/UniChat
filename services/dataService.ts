import { addDoc, collection, doc, getDoc, getDocs, onSnapshot, orderBy, query, serverTimestamp, setDoc, where } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { useState } from "react";
import { getCurrentUser } from "./authService";
import { router } from "expo-router";
import { translateText } from "./Tranlationservice";
import Translated from "../app/components/Translated";

// export async function getAllUser(){
// const userRef = collection(db,'Chat')
// const q = query(userRef,where('users','array-contains','fjjfjfjfj'),
// orderBy('updatedAt','desc'));

// onSnapshot(q,async (snapshot)=>{
//     for (let docSnap of snapshot.docs){
//         const chatId = docSnap.id;
//         const chat:any = docSnap.data();
//         console.log(chat);


//     }
// })


// }

export function createChatId(uid1: string, uid2: string): string {
    return [uid1, uid2].sort().join('_');
}
export async function openChat(otherChatInfo: any) {
    console.log('lamar', otherChatInfo);

    const currentUserId = getCurrentUser()?.uid ?? ''
    const chatId = createChatId(currentUserId, otherChatInfo)

    const chatRef = doc(db, 'Chats', chatId)
    const chatSnap = await getDoc(chatRef)
    console.log(chatId, 'extraordinare');


    if (!chatSnap.exists()) {
        await setDoc(chatRef, {
            users: [currentUserId, otherChatInfo],
            lastMessage: '',
            updateAt: serverTimestamp()

        })
    }

    router.push({
        pathname: `/chat/${chatId}`, params: {
            otherId: otherChatInfo
        }
    })
    console.log(chatId, otherChatInfo);


}



export async function getAllUser() {
    const ref = collection(db, 'Users')
    const querySnap = await getDocs(ref)
    const currentId = getCurrentUser()?.uid
    const arr: any[] = []
    querySnap.forEach((docSnap) => {
        if (docSnap.id !== currentId) {
            arr.push({ id: docSnap.id, ...docSnap.data() })
        }
    })
    console.log(arr);

    return arr

}
export async function sendMessage(input: any, otherId: any, recipientLanguage: string,senderLanguage:string) {
    if (!input.trim()) return

    const originalText = input.trim();
    let translatedText = originalText;

 if (recipientLanguage && senderLanguage && recipientLanguage !== senderLanguage) {
    try {
      translatedText = await translateText(originalText, recipientLanguage, senderLanguage);
    } catch (error) {
      console.log('Translation failed, saving original text only:', error);
    }
  }
    const messageRef = collection(db, `Chats/${otherId}/Messages`);
    await addDoc(messageRef, {
        senderId: getCurrentUser()?.uid,
        text: input.trim(),
        timestamp: serverTimestamp(),
        isRead: false,
        translated: translatedText
    });

    await setDoc(doc(db, 'Chats', otherId), {
        lastMessage: input.trim(),
        updatedAt: serverTimestamp(),
    }, { merge: true });


}


export function loadUserChats(uid: string, onChatsUpdate: (chats: any[]) => void) {
    console.log(uid);

    const chatsRef = collection(db, 'Chats');
    const q = query(
        chatsRef,
        where('users', 'array-contains', uid),
        orderBy('updatedAt', 'desc') // show recent chats first
    );

    const unsubscribe = onSnapshot(q, async (snapshot) => {
        const chats: any[] = [];

        for (let docSnap of snapshot.docs) {
            const chatId = docSnap.id;
            const chat: any = docSnap.data();

            // guard against self-chat
            const otherUid = chat.users.find((id: string) => id !== uid);
            if (!otherUid) {
                continue;
            }

            try {
                const otherUserSnap = await getDoc(doc(db, 'Users', otherUid));
                const otherUser = otherUserSnap.data();
                const messagesRef = collection(db, `Chats/${chatId}/Messages`);
                const unreadQ = query(messagesRef, where('isRead', '==', false));
                const unreadSnap = await getDocs(unreadQ);
                const unreadCount = unreadSnap.docs.filter(m => m.data()['senderId'] !== uid).length;

                chats.push({
                    id: docSnap.id,
                    uid: otherUid,
                    lastMessage: chat.lastMessage || "",
                    updatedAt: chat.updatedAt,
                    username: otherUser?.['username'] || "Unknown",
                    photoURL: otherUser?.['photoURL'] || "",
                    isOnline: otherUser?.['isOnline'] || false,
                    unreadCount,
                });
            } catch (err) {
                console.log(err);
            }
        }
        console.log(chats);

        onChatsUpdate(chats);

    });

    return unsubscribe;
}
