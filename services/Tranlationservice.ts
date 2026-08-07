// npx expo install expo-speech   (for the text-to-speech file below)
// No install needed for translation — MyMemory is a plain REST API, just fetch().

// MyMemory expects language codes like 'en', 'fr', 'yo' (Yoruba), 'ig' (Igbo),
// 'ha' (Hausa), etc. — standard two-letter ISO 639-1 codes.
//
// Honest note on quality: MyMemory pulls from a mix of sources depending on
// the language pair, so widely-used pairs (English<->French/Spanish) tend to
// be solid, while lower-resource languages can be rougher. Fine to build and
// ship with, worth revisiting later if translation quality becomes a real
// complaint from users.

export async function translateText(
  text: string,
  targetLang: string,
  sourceLang: string = 'en'
): Promise<string> {
  const langPair = `${sourceLang}|${targetLang}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
    text
  )}&langpair=${langPair}`;

  const response = await fetch(url);
  const data = await response.json();

  // MyMemory's response shape: { responseData: { translatedText: "..." }, ... }
  return data.responseData.translatedText;
}
