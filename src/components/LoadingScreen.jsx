import { useState, useEffect, useRef } from "react";

const STEPS = ["initializing system", "loading assets", "starting portfolio.exe"];
const DURATION = 1000;

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const onFinishRef = useRef(onFinish);
  const isDone = progress >= 100;

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  // Progress timer
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const value = Math.min(100, Math.round(((Date.now() - start) / DURATION) * 100));
      setProgress(value);
      if (value === 100) clearInterval(timer);
    }, 20);
    return () => clearInterval(timer);
  }, []);

  // Finish after fade out
  useEffect(() => {
    if (!isDone) return;
    const timer = setTimeout(() => onFinishRef.current(), 400);
    return () => clearTimeout(timer);
  }, [isDone]);

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black p-4 font-mono transition-opacity duration-300 delay-100 ${
        isDone ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-md border border-gray-700">
        {/* Title bar */}
        <div className="bg-gray-200 text-black text-xs px-3 py-1.5 truncate">
          C:\Windows\System32\cmd.exe
        </div>

        <div className="p-4 sm:p-5 text-xs sm:text-sm">
          {/* Boot steps */}
          {STEPS.map((step, i) => {
            const visible = progress >= i * 33;
            const complete = progress >= (i + 1) * 33;
            return (
              <div key={step} className={`flex justify-between gap-3 leading-7 ${visible ? "" : "invisible"}`}>
                <span className="text-gray-300 truncate">&gt; {step}</span>
                <span className={complete ? "text-green-500" : "text-gray-600"}>
                  {complete ? "[OK]" : "[..]"}
                </span>
              </div>
            );
          })}

          {/* Progress bar */}
          <div
            role="progressbar"
            aria-label="Loading"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="mt-4 flex items-center gap-3"
          >
            <div className="flex-1 h-2 bg-gray-900">
              <div className="h-full bg-green-500" style={{ width: `${progress}%` }} />
            </div>
            <span className="w-10 text-right text-green-500">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}