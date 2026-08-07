import { CircleAlert, Mic } from "lucide-react-native";
import { View, Text, TextInput, Button, TouchableOpacity, Pressable } from "react-native";
import { CustomInput } from "../components/CustomInput";
import { CustomButton } from "../components/CustomButton";
// import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useState } from "react";
import { signIn } from "../../services/authService";
import FullScreenLoader from "../components/FullScreenLoader";
export default function Login() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordError, setPasswordError] = useState(false);
    const [authError, setAuthError] = useState('')
    const isPassword = password.length < 7
    const [isLoading, setIsLoading] = useState(false)

    async function handleSignIn() {
        try {
            setIsLoading(true)
            await signIn(email, password)



        }
        catch (error: any) {
            console.log('pink sweat', error.code);

            const errorMessage = getMessages(error.code)
            setAuthError(errorMessage)

        }

    }
    function getMessages(code: string) {
        switch (code) {
            case 'auth/invalid-credential':
                return 'Invalid email or password. Please try again.';
            case 'auth/user-not-found':
                return 'No user found with this email.';
            case 'auth/email-already-in-use':
                return 'This email is already registered.';
            case 'auth/weak-password':
                return 'Password is too weak. Try a stronger one.';
            case 'auth/too-many-requests':
                return 'Too many attempts. Please try again later.';
            default:
                return 'Something went wrong. Please try again.';
        }

    }


    return (
        <>
            {
                isLoading ? (
                    <FullScreenLoader />

                ) : (
                    <View className="flex-1 flex items-center  justify-center bg-white">



                        <View className="flex flex-col justify-center items-center mb-8">
                            <View className="w-[50px] h-[50px] bg-green-500 rounded-lg flex justify-center items-center">
                                <Mic size={28} className="text-white"></Mic>
                            </View>
                            <Text className="text-lg font-semibold">9ja<Text className="text-green-500">Lingo</Text> </Text>
                            <Text>Welcome Back!</Text>

                        </View>
                        <View className="w-[90%] flex flex-col gap-6">
                            {
                                authError ? (
                                    <View className=" mt-2 mb- h-11 bg-red-50 outline-none rounded-md border flex-row border-red-300 bg-gray-100  flex  items-center gap-3 px-2 ">
                                        <CircleAlert size={20} className="text-red-500">

                                        </CircleAlert>
                                        <Text style={{ fontSize: 13 }} className="text-red-500">{authError}</Text>
                                    </View>
                                ) : (
                                    <View></View>
                                )
                            }
                            <View>
                                <View className=" w-full flex flex-col gap-2">
                                    <Text className="font-semibold">Email</Text>
                                    <CustomInput placeholder="Enter Username" value={email} onChangeText={setEmail} />
                                </View>
                                <View className="  w-full flex flex-col gap-2">
                                    <Text className="font-semibold">Password</Text>
                                    <CustomInput isPassword placeholder="Enter Password" value={password} onChangeText={setPassword} />
                                </View>
                                <Text className="text-right mt-3 text-green-500">Forgot Password</Text>

                            </View>

                            <View className="flex flex-col gap-6">

                                <CustomButton name={"Login"} onPress={handleSignIn} />


                                <View className="bg-gray-400 relative h-[1px] w-full flex justify-center items-center">
                                    <Text className="text- bg-white w-10 text-center absolute">OR</Text>
                                </View>

                                <TouchableOpacity className="bg-white border bg-gray-100 border-gray-300 py-3 rounded-2xl items-center">
                                    <Text className="text-gray-500 font-semibold text-base">
                                        Continue With Google
                                    </Text>
                                </TouchableOpacity>




                            </View>
                        </View>
                        <Text className="text-center mt-3">Don't Have An Account? <Pressable onPress={() => router.push("/register")}><Text className=" text-[16px]  text-green-500 font-semibold">SignUp</Text></Pressable>   </Text>









                    </View>
                )
            }
        </>




    );
}