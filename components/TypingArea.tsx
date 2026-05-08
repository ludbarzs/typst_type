"use client";

import { useState, useRef, useEffect } from "react";

const TARGET = "= Larger pool of Text, as they say! Lorem ipsu";

export default function TypingArea() {
  const [typed, setTyped] = useState("");
  const [caretKey, setCaretKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // focus the hidden input on click anywhere
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length <= TARGET.length) {
      setTyped(val);
      setCaretKey((k) => k + 1); // forces caret to remount → reruns animation
    }
  };

  return (
    <div className="cursor-text" onClick={() => inputRef.current?.focus()}>
      {/* Hidden real input */}
      <input
        ref={inputRef}
        value={typed}
        onChange={handleChange}
        className="absolute opacity-0 pointer-events-none"
        autoFocus
      />

      {/* Visual display */}
      <div className="font-mono text-2xl tracking-widest relative">
        {TARGET.split("").map((char, i) => {
          let color = "text-zinc-400";
          if (i < typed.length) {
            color = typed[i] === char ? "text-yellow-400" : "text-red-500";
          }

          const isCaretHere = i === typed.length;

          return (
            <span key={i} className="relative inline-block">
              {isCaretHere && (
                <span
                  key={caretKey}
                  className="caret-blink caret-move absolute -left-0.5 top-0 h-full w-0.5 bg-yellow-400"
                />
              )}
              {char === " " ? (
                <span
                  className={`${color} ${typed[i] !== undefined && typed[i] !== " " ? "bg-red-500/30" : ""}`}
                >
                  &nbsp;
                </span>
              ) : (
                <span className={color}>{char}</span>
              )}
            </span>
          );
        })}

        {/* Caret at the very end if fully typed */}
        {typed.length === TARGET.length && (
          <span className="inline-block relative w-0">
            <span
              key={caretKey}
              className="caret-blink caret-move absolute -left-0.5 top-0 h-full w-0.5 bg-yellow-400"
            />
          </span>
        )}
      </div>
    </div>
  );
}
