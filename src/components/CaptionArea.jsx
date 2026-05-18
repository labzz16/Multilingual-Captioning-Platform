import { useEffect, useRef } from "react";

export default function CaptionArea({ 
  caption, 
  englishCaption, 
  showEnglish, 
  fontSize, 
  selectedLang, 
  darkMode 
}) {
  const captionRef = useRef(null);

  // Auto-scroll to bottom when caption updates
  useEffect(() => {
    if (captionRef.current) {
      captionRef.current.scrollTop = captionRef.current.scrollHeight;
    }
  }, [caption]);

  return (
    <div className={darkMode
      ? "bg-white/5 backdrop-blur-xl rounded-[40px] border border-white/10 min-h-125 p-10 shadow-2xl animate-scale-in"
      : "bg-white/70 backdrop-blur-xl rounded-[40px] border border-blue-100 min-h-125 p-10 shadow-2xl animate-scale-in"
    }>
      <div className="flex flex-col gap-10" ref={captionRef}>
        {/* Main Captions */}
        <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <h2 className={darkMode ? "text-gray-300 text-xl font-bold mb-5 flex items-center gap-2" : "text-gray-700 text-xl font-bold mb-5 flex items-center gap-2"}>
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            {selectedLang} Captions
          </h2>
          <p
            style={{ fontSize: `${fontSize}px` }}
            className={`leading-relaxed wrap-break-words transition-all duration-300 ${
              darkMode ? "text-white" : "text-gray-800"
            } ${caption ? "animate-fade-in" : ""}`}
          >
            {caption || (
              <span className={darkMode ? "text-gray-500" : "text-gray-400"}>
                🎤 Click the mic to start live captions
              </span>
            )}
            {/* Typing cursor when listening and no final result yet */}
            {caption && !caption.endsWith(".") && !caption.endsWith("?") && !caption.endsWith("!") && !caption.endsWith("।") && (
              <span className="inline-block w-1 h-[1em] bg-current ml-1 animate-pulse align-middle" />
            )}
          </p>
        </div>

        {/* English Translation */}
        {showEnglish && (
          <div className={`${darkMode ? "border-t border-white/10" : "border-t border-blue-100"} pt-8 animate-slide-up`}>
            <h2 className={darkMode ? "text-cyan-300 text-xl font-bold mb-5 flex items-center gap-2" : "text-blue-600 text-xl font-bold mb-5 flex items-center gap-2"}>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              English Translation
            </h2>
            <p
              style={{ fontSize: `${fontSize - 4}px` }}
              className={`leading-relaxed wrap-break-words animate-fade-in ${
                darkMode ? "text-gray-200" : "text-gray-700"
              }`}
            >
              {englishCaption || (
                <span className={darkMode ? "text-gray-500" : "text-gray-400"}>
                  Translation will appear here...
                </span>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}