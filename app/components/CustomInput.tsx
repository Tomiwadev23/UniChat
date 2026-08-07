import { Eye, EyeOff } from "lucide-react-native";
import { useState } from "react";
import { Pressable, TextInput, TextInputProps, View } from "react-native";

interface CustomInputProps extends TextInputProps {
    isPassword?: boolean;
}

export const CustomInput = (props: CustomInputProps) => {
    const { isPassword, ...rest } = props;
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View className="w-full relative justify-center">
            <TextInput
                {...rest}
                secureTextEntry={isPassword && !showPassword}
                className="h-12 outline-none rounded-md border border-gray-300 bg-gray-100 pl-2 pr-12"
            />

            {isPassword && (
                <Pressable
                    onPress={() => setShowPassword(prev => !prev)}
                    style={{
                        position: "absolute",
                        right: 12,
                        top: 0,
                        bottom: 0,
                        justifyContent: "center",
                    }}
                >
                    {showPassword ? (
                        <EyeOff size={20} color="gray" />
                    ) : (
                        <Eye size={20} color="gray" />
                    )}
                </Pressable>
            )}
        </View>
    );
};