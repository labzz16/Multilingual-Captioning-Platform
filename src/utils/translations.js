import { sourceLangMap } from "../constants/languages.js";

export async function translateToEnglish(text, selectedLang) {
  try {
    const sourceLang = sourceLangMap[selectedLang] || "en";

    if (sourceLang === "en") {
      return text;
    }

    const cleanText = text
      .replace(/।/g, "")
      .replace(/[!?]/g, "")
      .trim();

    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        cleanText
      )}&langpair=${sourceLang}|en`
    );

    const data = await res.json();

    return data.responseData?.translatedText || cleanText;
  } catch (error) {
    console.error(error);
    return text;
  }
}

export async function convertToRealHindi(rawText) {
  try {
    const response = await fetch(
      "https://inputtools.google.com/request?itc=hi-t-i0-und&num=5&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: `text=${encodeURIComponent(rawText)}`,
      }
    );

    const data = await response.json();

    if (data[0] === "SUCCESS") {
      const suggestions = data[1][0][1];
      if (suggestions && suggestions.length > 0) {
        return suggestions[0];
      }
    }
    return rawText;
  } catch (err) {
    console.error(err);
    return rawText;
  }
}

export function addSmartPunctuation(text, rawText, selectedLang) {
  const lowerText = rawText.toLowerCase();

  const questionWords = [
    "what", "why", "when", "where", "who", "how",
    "kya", "kyu", "kaise", "kab", "kahaan",
    "क्या", "क्यों", "कैसे", "कहाँ", "कब"
  ];

  const exclamationWords = [
    "wow", "amazing", "awesome", "great",
    "वाह", "अरे"
  ];

  const isQuestion = questionWords.some(word => lowerText.includes(word));
  const isExclamation = exclamationWords.some(word => lowerText.includes(word));

  if (isQuestion) {
    return text + "?";
  } else if (isExclamation) {
    return text + "!";
  } else if (selectedLang === "Hindi") {
    return text + "।";
  } else {
    return text + ".";
  }
}