"use client";
import { useState, useRef, useEffect } from "react";

type Props = {
  target: string;
  onComplete: () => void;
};

export default function TypingArea({ target, onComplete }: Props) {
  const [typed, setTyped] = useState("");
  const [caretKey, setCaretKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (typed.length === target.length) {
        onComplete();
        return;
      }
      if (target[typed.length] === "\n") {
        // count leading whitespace on the next line
        let nextLine = typed.length + 1;
        let whitespace = "";
        while (
          nextLine < target.length &&
          (target[nextLine] === " " || target[nextLine] === "\t")
        ) {
          whitespace += target[nextLine];
          nextLine++;
        }
        setTyped((t) => t + "\n" + whitespace);
        setCaretKey((k) => k + 1);
      }
    } else if (e.key === "Backspace") {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        // delete last word
        setTyped((t) => t.replace(/[\w#"'().,\[\]]+\s*$/, ""));
      } else {
        setTyped((t) => t.slice(0, -1));
      }
      setCaretKey((k) => k + 1);
    } else if (e.key.length === 1) {
      // single printable character
      e.preventDefault();
      if (typed.length < target.length) {
        setTyped((t) => t + e.key);
        setCaretKey((k) => k + 1);
      }
    }
  };

  return (
    <div className="cursor-text" onClick={() => inputRef.current?.focus()}>
      <input
        ref={inputRef}
        onKeyDown={handleKeyDown}
        className="absolute opacity-0 pointer-events-none"
        autoFocus
        readOnly
      />

      <div
        className="font-mono text-xl relative w-full"
        style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
      >
        {target.split("").map((char, i) => {
          let color = "text-zinc-400";
          if (i < typed.length) {
            color = typed[i] === char ? "text-yellow-400" : "text-red-500";
          }
          const isCaretHere = i === typed.length;

          return (
            <span key={i}>
              {char === "\n" ? (
                <>
                  <span className="relative inline">
                    {isCaretHere && (
                      <span
                        key={caretKey}
                        className="caret-blink caret-move absolute -left-0.5 top-0 h-full w-0.5 bg-yellow-400"
                      />
                    )}
                    <span className={`${color} text-base`}>↵</span>
                  </span>
                  <br />
                </>
              ) : char === " " ? (
                <span className="relative inline">
                  {isCaretHere && (
                    <span
                      key={caretKey}
                      className="caret-blink caret-move absolute -left-0.5 top-0 h-full w-0.5 bg-yellow-400"
                    />
                  )}
                  <span
                    className={`${color} ${
                      typed[i] !== undefined && typed[i] !== " "
                        ? "bg-red-500/30"
                        : ""
                    }`}
                  >
                    &nbsp;
                  </span>
                </span>
              ) : (
                <span className="relative inline">
                  {isCaretHere && (
                    <span
                      key={caretKey}
                      className="caret-blink caret-move absolute -left-0.5 top-0 h-full w-0.5 bg-yellow-400"
                    />
                  )}
                  <span className={color}>{char}</span>
                </span>
              )}
            </span>
          );
        })}

        {typed.length === target.length && (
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
