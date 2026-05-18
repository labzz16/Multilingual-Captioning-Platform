import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import MainContent from "./components/MainContent.jsx";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition.js";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [fontSize, setFontSize] = useState(34);
  const [selectedLang, setSelectedLang] = useState("English");
  const [showEnglish, setShowEnglish] = useState(false);

  const {
    caption,
    englishCaption,
    isListening,
    previousCaptions,
    wordCount,
    wpm,
    startMic,
    stopMic,
    clearCaptions
  } = useSpeechRecognition(selectedLang);

  const toggleEnglish = () => {
    setShowEnglish(prev => !prev);
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ease-in-out ${
      darkMode
        ? "bg-linear-to-br from-[#020617] via-[#0f172a] to-[#111827] text-white"
        : "bg-linear-to-br from-[#dbeafe] via-[#eef2ff] to-[#ffffff] text-black"
    }`}>
      <div className="flex flex-col lg:flex-row animate-fade-in">
        <Sidebar
          darkMode={darkMode}
          isListening={isListening}
          wordCount={wordCount}
          wpm={wpm}
          previousCaptions={previousCaptions}
          fontSize={fontSize}
          showEnglish={showEnglish}
          onStartMic={startMic}
          onStopMic={stopMic}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
          onToggleEnglish={toggleEnglish}
          onClearCaptions={clearCaptions}
          onFontSizeChange={setFontSize}
        />
        <MainContent
          selectedLang={selectedLang}
          onSelectLang={setSelectedLang}
          caption={caption}
          englishCaption={englishCaption}
          showEnglish={showEnglish}
          fontSize={fontSize}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
}