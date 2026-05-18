import { useEffect, useRef, useState, useCallback } from "react";
import { speechLangMap } from "../constants/languages.js";
import { translateToEnglish, convertToRealHindi, addSmartPunctuation } from "../utils/translations.js";

export function useSpeechRecognition(selectedLang) {
  const [caption, setCaption] = useState("");
  const [englishCaption, setEnglishCaption] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [previousCaptions, setPreviousCaptions] = useState([]);
  const [wordCount, setWordCount] = useState(0);
  const [wpm, setWpm] = useState(0);
  
  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);
  const shouldRestartRef = useRef(false);

  const updateStats = useCallback((transcript) => {
    const words = transcript.trim().split(/\s+/).filter(Boolean);
    setWordCount(words.length);
    setWpm(Math.round(words.length / 0.0833));
  }, []);

  const addToPreviousCaptions = useCallback((text) => {
    const time = new Date().toLocaleTimeString();
    setPreviousCaptions(prev => {
      const updated = [...prev, `[${time}] ${text}`];
      if (updated.length > 10) {
        updated.shift();
      }
      return updated;
    });
  }, []);

  useEffect(() => {
    if (!("SpeechRecognition" in window || "webkitSpeechRecognition" in window)) {
      return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = speechLangMap[selectedLang];

    recognition.onresult = async (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        let text = event.results[i][0].transcript.trim();
        const rawText = text;

        if (selectedLang === "Hindi") {
          text = await convertToRealHindi(rawText);
        }

        if (event.results[i].isFinal && text.length > 0) {
          text = addSmartPunctuation(text, rawText, selectedLang);
        }

        transcript += text + " ";

        if (event.results[i].isFinal) {
          addToPreviousCaptions(text);

          if (selectedLang !== "English") {
            const eng = await translateToEnglish(rawText, selectedLang);
            setEnglishCaption(eng);
          } else {
            setEnglishCaption(rawText);
          }
        }
      }

      setCaption(transcript);
      updateStats(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
      if (event.error === 'not-allowed' || event.error === 'audio-capture') {
        isListeningRef.current = false;
        setIsListening(false);
      }
    };

    recognition.onend = () => {
      if (shouldRestartRef.current && isListeningRef.current) {
        try {
          recognition.start();
        } catch (e) {
          // Already started or destroyed
        }
      } else {
        isListeningRef.current = false;
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;

    if (isListeningRef.current && shouldRestartRef.current) {
      try {
        recognition.start();
      } catch (e) {
        // Ignore
      }
    }

    return () => {
      shouldRestartRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {
          // Already stopped
        }
        recognitionRef.current = null;
      }
    };
  }, [selectedLang, addToPreviousCaptions, updateStats]);

  const startMic = useCallback(async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });

      if (!recognitionRef.current) return;

      recognitionRef.current.lang = speechLangMap[selectedLang] || "en-US";
      shouldRestartRef.current = true;
      isListeningRef.current = true;
      recognitionRef.current.start();
      setIsListening(true);
    } catch {
      alert("Please allow microphone access.");
    }
  }, [selectedLang]);

  const stopMic = useCallback(() => {
    shouldRestartRef.current = false;
    isListeningRef.current = false;
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // Already stopped
      }
    }
    setIsListening(false);
  }, []);

  const clearCaptions = useCallback(() => {
    setCaption("");
    setEnglishCaption("");
    setPreviousCaptions([]);
    setWordCount(0);
    setWpm(0);
  }, []);

  return {
    caption,
    englishCaption,
    isListening,
    previousCaptions,
    wordCount,
    wpm,
    startMic,
    stopMic,
    clearCaptions
  };
}