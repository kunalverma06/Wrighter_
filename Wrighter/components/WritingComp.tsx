import { useState, useRef, useEffect } from "react";
import { Maximize2, Minimize2, GripVertical, Eye, EyeOff, Section } from "lucide-react";

interface Values {
  id: number,
  title:string,
  contentvalue:string
}

const WritingComp = ({content}:{content:Values}) => {
  const [text, setText] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [isResize, setIsResize] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const movingContainer = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setCharCount(text.length);
  }, [text]);

  const resizeHandler = () => {
    setIsResize((prev) => !prev);
  };

  return (
    <div
      ref={movingContainer}
      className={`rounded-2xl shadow-2xl duration-300 transition-all  ${
        isResize ? "w-screen h-screen relative left-0" : "w-[38vw] h-[30vw]   "
      } ${isVisible ? "backdrop-blur-sm" : ""}`}
    >
      {/* Animated gradient border */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-r opacity-0 blur-xl transition-all duration-500 ${
          isFocused ? "opacity-30 scale-105" : "group-hover:opacity-20"
        }`}
      />

      {/* Main container */}
      <div
        className={`absolute ${
          isResize ? "" : "rounded-3xl"
        } backdrop-blur-[1%] bg-white/1 w-full h-full border transition-all duration-100 ${
          isFocused
            ? "border-purple-400/50 border-2 shadow-2xl shadow-purple-500/20"
            : "border-white/10 shadow-xl group-hover:border-white/20"
        }`}
      >
        {/* Floating particles */}
        {isFocused && (
          <>
            <div className="absolute -top-2 left-1/4 w-2 h-2 bg-purple-400/30 rounded-full animate-ping opacity-60" />
            <div
              className="absolute -top-3 right-1/3 w-1.5 h-1.5 bg-pink-400/30 rounded-full animate-ping opacity-60"
              style={{ animationDelay: "0.3s" }}
            />
            <div
              className="absolute -top-1 right-1/4 w-2 h-2 bg-blue-400/20 rounded-full animate-ping opacity-60"
              style={{ animationDelay: "0.6s" }}
            />
          </>
        )}

        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 relative">
          <input
          value={content.title}
          onChange={(e)=>Section.title = e.target.value}
            placeholder="Title"
            type="text"
            className="w-full focus:outline-none text-2xl text-black bg-transparent"
            
          />

          <button
            onClick={() => setIsVisible((prev) => !prev)}
            className="p-1 rounded-lg hover:bg-white /10 transition-all absolute right-10"
          >
            {isVisible ? (
              <Eye className="w-5 h-5 text-white/70" />
            ) : (
              <EyeOff className="w-5 h-5 text-white/70" />
            )}
          </button>

          

          {/* Resize Button */}
          <button
            onClick={resizeHandler}
            className="p-1 rounded-lg hover:bg-white/10 transition-all absolute right-2"
          >
            {isResize ? (
              <Minimize2 className="w-5 h-5 text-white/70" />
            ) : (
              <Maximize2 className="w-5 h-5 text-white/70" />
            )}
          </button>
        </div>

        {/* Input area */}
        <div className="p-2 flex w-full h-full">
          <textarea
            ref={inputRef}
            value={content.contentvalue}
            onChange={(e) => setText(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Start writing something amazing..."
            className={`w-full h-[22vw] bg-transparent text-white text-lg placeholder:text-white/30 focus:outline-none transition-all duration-300 resize-none overflow-y-auto overflow-x-hidden whitespace-pre-wrap ${
              isFocused ? "scale-[1.01]" : ""
            }`}
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              textShadow: isFocused
                ? "0 0 20px rgba(168, 85, 247, 0.3)"
                : "none",
            }}
          />
        </div>
      </div>

      {/* Floating glow effect */}
      <div
        className={`absolute inset-0 rounded-3xl bg-gradient-to-r blur-2xl transition-opacity duration-500 -z-10 ${
          isFocused ? "opacity-50" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default WritingComp;
