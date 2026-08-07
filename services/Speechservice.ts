import * as Speech from 'expo-speech';

// Speaks the given text out loud, in the given language, using the device's
// built-in text-to-speech voices. Free, on-device, works in Expo Go —
// no dev build needed for this part.
//
// languageCode examples: 'en-US', 'fr-FR', 'yo-NG' (Yoruba), 'ha-NG' (Hausa)
// Device voice support varies by phone/OS — not every language will have a
// natural-sounding voice installed on every device.
export function speakText(text: string, languageCode: string = 'en-US') {
    Speech.speak(text, {
        language: languageCode,
        pitch: 1.0,
        rate: 1.0,
    });
}

// Useful if you add a "stop" button, or want to cut off speech when
// navigating away from a screen.
export function stopSpeaking() {
    Speech.stop();
}
