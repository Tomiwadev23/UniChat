import { router } from "expo-router"
import { TouchableOpacity, Text, TouchableOpacityProps } from "react-native"

interface CustomButtonProps extends TouchableOpacityProps { name: string; }
export const CustomButton = ({ name,disabled, ...rest }: CustomButtonProps) => {
    return (
        <>
            <TouchableOpacity {...rest}
            disabled={disabled}

                className={`bg-green-500 py-3 rounded-2xl items-center disabled:bg-white disabled:text-red-500`}>
                <Text className="text-white font-semibold text-base">
                    {name}
                </Text>
            </TouchableOpacity>


            

        </>
    )
}