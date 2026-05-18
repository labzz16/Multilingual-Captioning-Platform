export default function MicControl({ isListening, onStart, onStop, darkMode }) {
  return (
    <div className={darkMode 
      ? "bg-white/5 rounded-3xl p-5 mb-6 border border-white/10 animate-scale-in" 
      : "bg-white rounded-3xl p-5 mb-6 border border-blue-100 shadow-lg animate-scale-in"
    }>
      <div className="flex items-center gap-4">
        <div className="relative">
          {/* Pulse ring when listening */}
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-red-500 animate-pulse-ring" />
          )}
          <button
            onClick={isListening ? onStop : onStart}
            className={isListening
              ? "relative w-16 h-16 rounded-full bg-red-500 text-3xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
              : "relative w-16 h-16 rounded-full bg-green-500 text-3xl flex items-center justify-center hover:scale-110 transition-transform duration-300"
            }
          >
            🎤
          </button>
        </div>
        
        <div className="flex-1">
          <h2 className="text-xl font-bold">
            {isListening ? "Listening..." : "Mic Stopped"}
          </h2>
          <p className={darkMode ? "text-gray-400" : "text-gray-500"}>
            Real-time captioning
          </p>
        </div>

        {/* Sound wave animation when listening */}
        {isListening && (
          <div className="flex items-center gap-1 h-6 text-red-500">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="sound-bar"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}