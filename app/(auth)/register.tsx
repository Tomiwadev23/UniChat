import { CircleAlert, Mic } from "lucide-react-native";
import { View, Text, TouchableOpacity, Pressable } from "react-native";
import { CustomInput } from "../components/CustomInput";
import { CustomButton } from "../components/CustomButton";
import CustomCheckbox from "../components/CustomCheckBox";
import { router } from "expo-router";
import { useState } from "react";
import { signUp } from "../../services/authService";
import BottomModal from "../components/Bottommodal";
import LanguagePickerModal from "../components/LanguagePickerModal";
import { getDeviceDefaultLanguage } from "../components/LanguagePickerModal";

export default function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setconfirmPassword] = useState('')
    const [passwordError, setPasswordError] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);
    const [authError, setAuthError] = useState('')
    const [language, setLanguage] = useState(() => getDeviceDefaultLanguage().code);
    const [visible, setVisible] = useState(false)
    const [languageName, setLanguageName] = useState('');


    const profileInfo = {
        email: email,
        username: username,
        password: password,
        language:language

    }



    function getSignUpErrorMesssage(code: string) {
        switch (code) {
            case 'auth/email-already-in-use':
                return 'This email is already registered. Try to log in instead.';
            case 'auth/invalid-email':
                return 'Please enter a valid email address.';
            case 'auth/operation-not-allowed':
                return 'Email sign-up is disabled. Please contact support.';
            case 'auth/weak-password':
                return 'Password is too weak. Use at least 6 characters.';
            case 'auth/network-request-failed':
                return 'Network error. Please check your internet connection.';
            case 'auth/too-many-requests':
                return 'Too many attempts. Please try again later.';
            case 'auth/internal-error':
                return 'Something went wrong. Please try again.';
            default:
                return 'Unable to sign up. Please try again.';
        }
    }
    async function handleSignUp() {
       
        
            try {
                await signUp(profileInfo)

            } catch (error: any) {
                console.log(error.code);
                const errorMessage = getSignUpErrorMesssage(error.code)
                setAuthError(errorMessage)

            }
     

    }

    const isTooShort = password.length > 0 && password.length <= 7;
    const doesNotMatch = confirmPassword.length > 0 && password !== confirmPassword;

    let errorMessage = '';
    if (isTooShort && doesNotMatch) {
        errorMessage = 'Password must be more than 7 characters and passwords do not match';
    } else if (isTooShort) {
        errorMessage = 'Password must be more than 7 characters';
    } else if (doesNotMatch) {
        errorMessage = 'Passwords do not match';
    }




    return (
        <View className="flex-1 flex items-center  justify-center bg-white">

            <View className="flex flex-col justify-center items-center mb-8">
                <View className="w-[50px] h-[50px] bg-green-500 rounded-lg flex justify-center items-center">
                    <Mic size={28} className="text-white"></Mic>
                </View>
                <Text className="text-lg font-semibold">9ja<Text className="text-green-500">Lingo</Text> </Text>
                <Text>Create An Account!</Text>

            </View>
            <View className="w-[90%] flex flex-col gap-6">


                <View className="flex gap-1">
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

                    <View className=" w-full flex flex-col gap-2">
                        <Text className="font-semibold">Username</Text>
                        <CustomInput placeholder="Enter your username" value={username} onChangeText={setUsername} />
                    </View>
                    <View className=" w-full flex flex-col gap-2">
                        <Text className="font-semibold">Email</Text>
                        <CustomInput placeholder="Enter your email" value={email} onChangeText={setEmail} />
                    </View>
                    <View className="  w-full flex flex-col gap-2">
                        <Text className="font-semibold">Password</Text>
                        <CustomInput isPassword placeholder="Enter your password" value={password} onChangeText={setPassword} />
                    </View>
                    <Pressable className="" onPress={() => {
                        setVisible(true)
                    }}>
                        <View className="  w-full flex flex-col gap-2">
                            <Text className="font-semibold">Select Language</Text>
                            <CustomInput placeholder="Select Language" value={language} onChangeText={setLanguage} />
                        </View>
                    </Pressable>

                    {errorMessage !== '' && (
                        <View className="mt-2 mb-2 h-11 bg-red-50 outline-none rounded-md border flex-row border-red-300 bg-gray-100 flex items-center gap-3 px-5">
                            <CircleAlert size={20} className="text-red-500" />
                            <Text style={{ fontSize: 13 }} className="text-red-500">
                                {errorMessage}
                            </Text>
                        </View>
                    )}

                    <View className="flex flex-row gap-2 items-center mt-1">
                        <CustomCheckbox checked={agreedToTerms} onToggle={() => setAgreedToTerms(!agreedToTerms || !errorMessage)} />
                        <Text className="text-[12px]">I Agree With <Pressable
                        ><Text className="text-green-500 underline">Terms & Condition</Text></Pressable> </Text>
                    </View>




                </View>

                <View className="flex flex-col gap-6">

                    <CustomButton name={"Create An Account"} onPress={handleSignUp} disabled={!agreedToTerms || isTooShort || doesNotMatch || password.length === 0} />


                    <View className="bg-gray-400 relative h-[1px] w-full flex justify-center items-center">
                        <Text className="text- bg-white w-10 text-center absolute">OR</Text>
                    </View>

                    <TouchableOpacity onPress={() => {
                        router.push("/verifyEmail")
                    }} className="bg-white border bg-gray-100 border-gray-300 py-3 rounded-2xl items-center">
                        <Text className="text-gray-500 font-semibold text-base">
                            Create With Google
                        </Text>
                    </TouchableOpacity>




                </View>
            </View>
            <Text className="text-center mt-3">Already Have An Account? <Pressable onPress={() => router.push("/login")}><Text className="text-green-500 text-[16px] font-semibold">Login</Text></Pressable>   </Text>


            <LanguagePickerModal
                visible={visible}
                onClose={() => setVisible(false)}
                onSelectLanguage={(code, name) => {
                    setLanguage(code);
                    setLanguageName(name);
                }}
            />





        </View>
    );
}