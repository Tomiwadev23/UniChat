// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";
// Note: getAnalytics is NOT included — it's a web-only feature and will
// crash a React Native app, since it depends on browser APIs that don't exist here.

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAt_zW2CXrSjGRdndUcMhgHxATLarHOj-0",
  authDomain: "jalingo-6026f.firebaseapp.com",
  projectId: "jalingo-6026f",
  storageBucket: "jalingo-6026f.firebasestorage.app",
  messagingSenderId: "565079166108",
  appId: "1:565079166108:web:58bb9e21d61a68a66fb159",
  measurementId: "G-2L5FGYK7ZQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export these so any other file in your app can just import { db, auth, storage }
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
