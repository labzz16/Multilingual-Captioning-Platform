import MicControl from "./MicControl.jsx";
import Stats from "./Stats.jsx";
import PreviousCaptions from "./PreviousCaptions.jsx";
import SettingsPanel from "./SettingsPanel.jsx";

export default function Sidebar({
  darkMode,
  isListening,
  wordCount,
  wpm,
  previousCaptions,
  fontSize,
  showEnglish,
  onStartMic,
  onStopMic,
  onToggleDarkMode,
  onToggleEnglish,
  onClearCaptions,
  onFontSizeChange
}) {
  return (
    <aside className={`lg:w-[320px] w-full p-6 transition-all duration-500 ${
      darkMode
        ? "bg-white/5 backdrop-blur-xl border-r border-white/10"
        : "bg-white/70 backdrop-blur-xl border-r border-blue-100 shadow-lg"
    }`}>
      {/* Logo with hover animation */}
      <div className="flex items-center gap-4 mb-10 group cursor-default">
        <div className="w-16 h-16 rounded-3xl bg-linear-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-3xl shadow-xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
          🌐
        </div>
        <div>
          <h1 className="text-4xl font-black bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            HALScribe
          </h1>
          <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
            Live Captioning
          </p>
        </div>
      </div>

      <MicControl 
        isListening={isListening} 
        onStart={onStartMic} 
        onStop={onStopMic} 
        darkMode={darkMode} 
      />

      <Stats wordCount={wordCount} wpm={wpm} darkMode={darkMode} />
      
      <PreviousCaptions captions={previousCaptions} darkMode={darkMode} />

      <SettingsPanel
        darkMode={darkMode}
        onToggleDarkMode={onToggleDarkMode}
        showEnglish={showEnglish}
        onToggleEnglish={onToggleEnglish}
        onClearCaptions={onClearCaptions}
        fontSize={fontSize}
        onFontSizeChange={onFontSizeChange}
      />
    </aside>
  );
}