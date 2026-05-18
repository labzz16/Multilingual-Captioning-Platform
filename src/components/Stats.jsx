import { useEffect, useRef, useState } from "react";

function AnimatedNumber({ value, darkMode }) {
  const [display, setDisplay] = useState(0);
  const prevRef = useRef(0);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    const duration = 400;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * easeOut);
      setDisplay(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
    prevRef.current = value;
  }, [value]);

  return (
    <h2 className="text-4xl font-black tabular-nums">
      {display}
    </h2>
  );
}

export default function Stats({ wordCount, wpm, darkMode }) {
  const statCardClass = darkMode
    ? "bg-white/5 p-5 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors duration-300"
    : "bg-white p-5 rounded-3xl shadow-lg border border-blue-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300";

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      <div className={`${statCardClass} animate-scale-in`} style={{ animationDelay: "0.1s" }}>
        <p className={darkMode ? "text-gray-400" : "text-gray-500"}>Words</p>
        <AnimatedNumber value={wordCount} darkMode={darkMode} />
      </div>
      <div className={`${statCardClass} animate-scale-in`} style={{ animationDelay: "0.2s" }}>
        <p className={darkMode ? "text-gray-400" : "text-gray-500"}>WPM</p>
        <AnimatedNumber value={wpm} darkMode={darkMode} />
      </div>
    </div>
  );
}