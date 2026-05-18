import LanguageSelector from "./LanguageSelector.jsx";

export default function Header({ selectedLang, onSelectLang, darkMode }) {
  return (
    <div className={darkMode
      ? "bg-white/5 rounded-[40px] p-8 border border-white/10 mb-8 backdrop-blur-xl animate-slide-up"
      : "bg-white/70 rounded-[40px] p-8 border border-blue-100 mb-8 backdrop-blur-xl shadow-lg animate-slide-up"
    }>
      <div className="flex flex-col gap-8">
        <div className="flex items-center gap-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="text-6xl hover:scale-110 transition-transform duration-300 cursor-default">
            💬
          </div>
          <div>
            <h1 className="text-5xl font-black bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Live Captions
            </h1>
            <p className={darkMode ? "text-gray-400 mt-2" : "text-gray-600 mt-2"}>
              Real-time multilingual captioning
            </p>
          </div>
        </div>
        <LanguageSelector 
          selectedLang={selectedLang} 
          onSelect={onSelectLang} 
          darkMode={darkMode} 
        />
      </div>
    </div>
  );
}