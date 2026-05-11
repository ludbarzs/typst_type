"use client";
import { useState } from "react";
import TypingArea from "@/components/TypingArea";
import ExplanationBox from "@/components/ExplanationBox";
import { lessons } from "@/lessons/index";

export default function Home() {
  const [lessonIndex, setLessonIndex] = useState(0);
  const lesson = lessons[lessonIndex];

  const handleComplete = () => {
    if (lessonIndex < lessons.length - 1) {
      setLessonIndex((i) => i + 1);
    } else {
      console.log("all done!");
    }
  };

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center px-8">
      <div className="w-full max-w-2xl">
        <p className="text-xs font-mono text-zinc-400 mb-1">
          {lessonIndex + 1} / {lessons.length}
        </p>
        <h2 className="text-lg font-semibold text-zinc-800 mb-6">
          {lesson.title}
        </h2>
        {lesson.explanation && (
          <ExplanationBox
            text={lesson.explanation.text}
            example={lesson.explanation.example}
          />
        )}
        <TypingArea
          key={lesson.id}
          target={lesson.target}
          onComplete={handleComplete}
        />
      </div>
    </main>
  );
}
