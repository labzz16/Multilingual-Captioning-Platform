export default function SettingsPanel({ 
  darkMode, 
  onToggleDarkMode, 
  showEnglish, 
  onToggleEnglish, 
  onClearCaptions,
  fontSize,
  onFontSizeChange
}) {
  return (
    <div className="space-y-4 animate-scale-in" style={{ animationDelay: "0.3s" }}>
      <div className={darkMode
        ? "bg-white/5 rounded-3xl p-5 mb-6 border border-white/10"
        : "bg-white rounded-3xl p-5 mb-6 border border-blue-100 shadow-lg"
      }>
        <div className="flex justify-between mb-3">
          <span className="font-bold">Font Size</span>
          <span className="tabular-nums">{fontSize}px</span>
        </div>
        <input
          type="range"
          min="20"
          max="60"
          value={fontSize}
          onChange={(e) => onFontSizeChange(Number(e.target.value))}
          className="w-full accent-blue-500 cursor-pointer transition-all"
        />
      </div>

      <button
        onClick={onToggleDarkMode}
        className={darkMode
          ? "w-full py-4 rounded-2xl bg-yellow-500 text-black font-bold hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/25 transition-all duration-300 active:scale-95"
          : "w-full py-4 rounded-2xl bg-linear-to-r from-blue-500 to-cyan-400 text-white font-bold hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 active:scale-95"
        }
      >
        {darkMode ? "☀️ Disable Dark Mode" : "🌙 Enable Dark Mode"}
      </button>

      <button
        onClick={onToggleEnglish}
        className="w-full py-4 rounded-2xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-bold hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 active:scale-95"
      >
        {showEnglish ? "Hide English" : "Show in English"}
      </button>

      <button
        onClick={onClearCaptions}
        className="w-full py-4 rounded-2xl bg-linear-to-r from-red-500 to-pink-500 text-white font-bold hover:scale-105 hover:shadow-lg hover:shadow-red-500/25 transition-all duration-300 active:scale-95"
      >
        Clear Captions
      </button>
    </div>
  );
}