export default function PreviousCaptions({ captions, darkMode }) {
  return (
    <div className={darkMode
      ? "bg-white/5 rounded-3xl p-5 mb-6 border border-white/10 animate-scale-in"
      : "bg-white rounded-3xl p-5 mb-6 border border-blue-100 shadow-lg animate-scale-in"
    }>
      <h2 className="text-xl font-bold mb-4">Previous Captions</h2>
      <div className="h-45 overflow-y-auto whitespace-pre-line text-sm leading-relaxed space-y-2">
        {captions.map((cap, index) => (
          <div
            key={`${cap}-${index}`}
            className={`p-2 rounded-xl animate-slide-up ${
              darkMode 
                ? "bg-white/5 hover:bg-white/10" 
                : "bg-gray-50 hover:bg-blue-50"
            } transition-colors duration-200`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <span className={darkMode ? "text-cyan-400 font-mono text-xs" : "text-blue-500 font-mono text-xs"}>
              {cap.match(/\[(.*?)\]/)?.[0]}
            </span>
            <span className={darkMode ? "text-gray-300" : "text-gray-700"}>
              {" "}{cap.replace(/\[[^\]]+\]\s*/, "")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}