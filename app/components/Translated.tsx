import { Mic } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, Text, View } from "react-native";

export default function Translated() {

    return (


        <View style={{ width: 100, height: 100, justifyContent: "center", alignItems: "center" }}>
            
            <View
                className="rounded-full bg-green-500 flex items-center justify-center"
                style={{ borderRadius: 100, width: 100, height: 100 }}
            >
                <Mic size={28} className="text-white"></Mic>

            </View>
        </View>
    );
}