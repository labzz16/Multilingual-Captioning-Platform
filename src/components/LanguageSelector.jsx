import { languages } from "../constants/languages.js";

export default function LanguageSelector({ selectedLang, onSelect, darkMode }) {
  return (
    <div className="flex flex-wrap gap-3">
      {languages.map((lang, index) => (
        <button
          key={lang}
          onClick={() => onSelect(lang)}
          className={`relative px-5 py-2.5 rounded-full font-bold transition-all duration-300 ${
            selectedLang === lang
              ? "bg-linear-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30 scale-105"
              : darkMode
                ? "bg-white/10 text-white hover:bg-white/20 hover:scale-105"
                : "bg-white shadow border border-blue-100 text-gray-700 hover:bg-blue-50 hover:border-blue-300 hover:scale-105"
          }`}
          style={{ 
            animationDelay: `${index * 0.03}s`,
            animation: "scale-in 0.3s ease-out forwards",
            opacity: 0 
          }}
        >
          {lang}
          {selectedLang === lang && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
          )}
        </button>
      ))}
    </div>
  );
}