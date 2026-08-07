import { useState } from 'react';
import { View, Text, TextInput, FlatList, Pressable } from 'react-native';
import BottomModal from "../components/Bottommodal";
import { LANGUAGES } from '../../services/languages'; // adjust path
import { getLocales } from 'expo-localization';

export default function LanguagePickerModal({
    visible,
    onClose,
    onSelectLanguage,
}: {
    visible: boolean;
    onClose: () => void;
    onSelectLanguage: (code: string, name: string) => void;
}) {
    const [searchQuery, setSearchQuery] = useState('');

    // Live filter — no debounce needed here, since filtering an in-memory
    // list of ~20 items is instant, unlike a Firestore search.
    const filteredLanguages = LANGUAGES.filter((lang) =>
        lang.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
    );

    function handleSelect(code: string, name: string) {
        onSelectLanguage(code, name);
        setSearchQuery(''); // reset search for next time it's opened
        onClose();
    }

    return (
        <BottomModal visible={visible} onClose={onClose}>
            <Text className="text-lg font-semibold mb-2">Select Any Language</Text>

            <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search languages..."
                className="bg-gray-100 border outline-none border-gray-200 rounded-lg px-4 py-3 mb-3"
            />

            <FlatList
                data={filteredLanguages}
                keyExtractor={(item) => item.code}
                style={{ maxHeight: 320 }} // keeps the sheet from growing past a usable height
                ListEmptyComponent={
                    <Text className="text-gray-400 text-center py-4">No languages found</Text>
                }
                renderItem={({ item }) => (
                    <Pressable
                        onPress={() => handleSelect(item.code, item.name)}
                        className="py-3 border-b border-gray-100  h-full flex flex-row justify-between items-center px-2"
                    >
                        <Text className="text-base text-gray-800">{item.name}</Text>
                        <Text className="text-base text-gray-800">{item.code}</Text>


                    </Pressable>
                )}
            />
        </BottomModal>
    );
}


export function getDeviceDefaultLanguage() {
    const deviceCode = getLocales()[0]?.languageCode;
    const match = LANGUAGES.find((lang) => lang.code === deviceCode);
    return match ?? LANGUAGES.find((lang) => lang.code === 'en')!;
}
