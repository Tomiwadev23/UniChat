import { Pressable } from "react-native";
import { Check } from "lucide-react-native";
import { useState } from "react";
interface CustomCheckboxProps {
  checked: boolean;
  onToggle: () => void;
}
export default function CustomCheckbox({ checked, onToggle }: CustomCheckboxProps) {

  return (
    <Pressable
      onPress={onToggle}
      className={`w-4 h-4 rounded border items-center justify-center ${
        checked ? "bg-green-500 border-green-500" : "border-gray-400"
      }`}
    >
      {checked && <Check size={16} color="white" />}
    </Pressable>
  );
}