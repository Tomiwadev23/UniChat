import { ArrowLeft, Mail, MailCheck } from "lucide-react-native"
import { View, Text, TouchableOpacity, StatusBar, Pressable } from "react-native"
import { CustomButton } from "../components/CustomButton"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { router, useFocusEffect } from "expo-router"
import { useCallback, useEffect, useState } from "react"
import { checkIfEmailVerified, getCurrentUser, resendVerificationEmail } from "../../services/authService"
export default function VerifyEmail() {
    const [verified, setVerified] = useState(false)
    const [isDisabled, setIsDisabled] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [userEmail, setUserEmail] = useState<string | undefined>(undefined);
    useFocusEffect(
        useCallback(() => {
            handleEmailVerification();

            const intervalId = setInterval(async () => {
                const emailVerified = await handleEmailVerification();
                if (emailVerified) {
                    clearInterval(intervalId);
                }
            }, 3000);

            // Runs when the screen loses focus — navigated away from,
            // even if it's still technically mounted underneath.
            return () => {
                clearInterval(intervalId);
            };
        }, [])
    );

    async function handleEmailVerification() {
        const emailVerified = await checkIfEmailVerified()
        console.log('it should wokr this way', emailVerified);
        setVerified(emailVerified)
        return emailVerified;

    }
    async function handleResendCode() {
        try {
            await resendVerificationEmail();
            setIsDisabled(true);
            setCountdown(60);
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        if (!isDisabled) return;

        const intervalId = setInterval(() => {
            setCountdown((prev) => {
                if (prev <= 1) {
                    clearInterval(intervalId);
                    setIsDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isDisabled]);

    return (
        <>
            <View className="w-screen h-screen">
                <StatusBar className="bg-red-500 h-11">

                </StatusBar>
                <SafeAreaProvider>
                    <View className="bg-white w-screen h-screen flex justify-center items-center">
                        <View className="fixed top-0 left-0 p-4">
                            <Pressable onPress={() => {
                                router.push("/register")
                            }}>
                                <ArrowLeft></ArrowLeft>

                            </Pressable>
                        </View>

                        {
                            verified ? (
                                <View className="bg-white gap-3 dark:bg-gray-800 shadow-lg w-[80%] h-fit rounded-xl p-5 flex items-center flex-col text-center ">
                                    <View className="flex gap-2 flex-col items-center">
                                        <View className="bg-green-500 rounded-full p-3">
                                            <MailCheck size={28} color={"white"}></MailCheck>

                                        </View>
                                        <Text className="text-[20px] font-bold text-green-500">Verify Your Email</Text>

                                        <Text className="text-center">Your email <Text className="font-semibold text-[16px]">{userEmail}</Text> has been successfully verified</Text>
                                    </View>
                                    <TouchableOpacity onPress={() => {
                                        router.push('/(tabs)')
                                    }} className=" w-full bg-green-500 py-3 rounded-2xl items-center">
                                        <Text className="text-white font-semibold text-base">
                                            Continue to App
                                        </Text>

                                    </TouchableOpacity>


                                </View>
                            ) : (
                                <View className="bg-white gap-3 dark:bg-gray-800 shadow-lg w-[80%] h-fit rounded-xl p-5 flex items-center flex-col text-center ">
                                    <View className="flex gap-2 flex-col items-center">
                                        <View className="bg-green-500 rounded-full p-3">
                                            <MailCheck size={28} color={"white"}></MailCheck>

                                        </View>
                                        <Text className="text-[20px] font-bold text-green-500">Verify Your Email</Text>

                                        <Text className="text-center">We've sent a verification link to <Text className="font-semibold text-[16px]">{userEmail}</Text>. Check your inbox (and spam folder) before continuing</Text>
                                    </View>
                                    <TouchableOpacity
                                        onPress={handleResendCode}
                                        disabled={isDisabled}
                                        className="w-full bg-green-500 py-3 rounded-2xl items-center disabled:bg-gray-300 disabled:opacity-60"
                                    >
                                        <Text className="text-white font-semibold text-base">
                                            {isDisabled ? `Resend in ${countdown}s` : 'Resend Verification Email'}
                                        </Text>
                                    </TouchableOpacity>


                                </View>
                            )
                        }




                    </View>


                </SafeAreaProvider>


            </View>

        </>
    )
}