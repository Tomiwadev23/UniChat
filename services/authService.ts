import { useEffect, useState } from 'react';
import { auth, db } from '../firebaseConfig'; // adjust path based on where this file sits
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import { router } from 'expo-router';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Languages } from 'lucide-react-native';

// Think of this file like an Angular service: every screen imports the
// functions it needs from HERE, instead of calling Firebase directly.
// If Firebase's API ever changes, you only update this one file.

/**
 * Creates a new account, then immediately sends a verification email to it.
 */

export async function signUp(profileInfo: any) {



  const userCredential = await createUserWithEmailAndPassword(auth, profileInfo.email, profileInfo.password);
  const user = userCredential.user;
    console.log(user.uid);
      console.log(profileInfo);


  await sendEmailVerification(user);
  router.push('verifyEmail')
  console.log(user.uid);
  



  const ref = doc(db, 'Users', user.uid)
  await setDoc(ref, {
    email: profileInfo.email,
    username: profileInfo.username,
    usersearch: profileInfo.username.toLowerCase(),
    photoUrl: '',
    lastSeen: serverTimestamp(),
    createdAt: serverTimestamp(),
    id: user.uid,
    language:profileInfo.language
  })




  return user;
}

/**
 * Logs an existing user in with email + password.
 */
export async function signIn(email: string, password: string) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  router.push('/(tabs)')
  return userCredential.user;
}

/**
 * Logs the current user out.
 */
export async function logOut() {
  await signOut(auth);
  console.log(auth,'fuga');
  
  router.push('/login')
}

/**
 * Sends (or re-sends) a verification email to whoever is currently logged in.
 * Use this on your Verify Email screen's "Resend email" button.
 */
export async function resendVerificationEmail() {
  if (!auth.currentUser) throw new Error('No user is currently logged in.');
  await sendEmailVerification(auth.currentUser);
}

/**
 * Firebase caches the user's info, so "emailVerified" can be stale.
 * Call this to force-refresh it, then check auth.currentUser.emailVerified.
 * Use this on your Verify Email screen, e.g. on a "I've verified" button
 * or on a timer that checks every few seconds.
 */
export async function checkIfEmailVerified(): Promise<boolean> {
  if (!auth.currentUser) return false;
  await auth.currentUser.reload();
  return auth.currentUser.emailVerified;
}

/**
 * Sends a "reset your password" email.
 */
export async function resetPassword(email: string) {
  await sendPasswordResetEmail(auth, email);
}

/**
 * Returns whoever is logged in right now, or null if nobody is.
 * Note: right after app startup, Firebase may not have loaded this yet —
 * for anything that needs to REACT to login state changing, use
 * subscribeToAuthChanges below instead.
 */
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

/**
 * Runs `callback` immediately with the current user, and again every time
 * the user logs in or out. Returns an "unsubscribe" function — call it when
 * your component unmounts to stop listening.
 *
 * Typical use: call this once, high up in your app (e.g. in your root
 * layout), to decide whether to show the Auth screens or the main app.
 */
export function subscribeToAuthChanges(callback: (user: User | null) => void) {
  return onAuthStateChanged(auth, callback);
}
