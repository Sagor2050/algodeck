"use client";

import { useState } from "react";
import { submitAttempt, getExplanation } from "@/app/actions/quizActions";

interface QuestionOption {
  id: number;
  content: string;
  isCorrect: boolean;
  questionId: number;
}

interface Question {
  id: number;
  content: string;
  topic: string;
  difficulty: number;
  explanation: string | null;
  options: QuestionOption[];
}

interface QuizCardProps {
  initialQuestion: Question | null;
  userId: string;
}

export default function QuizCard({ initialQuestion, userId }: QuizCardProps) {
  const [question, setQuestion] = useState<Question | null>(initialQuestion);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!question) {
    return (
      <div className="flex justify-center items-center h-96">
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">No questions available. Check back later!</p>
      </div>
    );
  }

  const handleOptionClick = (optionId: number) => {
    if (!submitted) {
      setSelectedOption(optionId);
    }
  };

  const handleSubmit = async () => {
    if (selectedOption === null) {
      alert("Please select an option");
      return;
    }

    const selectedOpt = question.options.find((opt) => opt.id === selectedOption);
    if (!selectedOpt) return;

    setLoading(true);
    await submitAttempt(userId, question.id, selectedOpt.isCorrect);
    setSubmitted(true);
    setLoading(false);
  };

  const handleShowExplanation = async () => {
    if (explanation) {
      setShowExplanation(!showExplanation);
      return;
    }

    setLoading(true);
    const exp = await getExplanation(question.id);
    setExplanation(exp);
    setShowExplanation(true);
    setLoading(false);
  };

  const handleNextQuestion = () => {
    setQuestion(null);
    setSelectedOption(null);
    setSubmitted(false);
    setShowExplanation(false);
    setExplanation(null);
  };

  const selectedOpt = question.options.find((opt) => opt.id === selectedOption);
  const isCorrect = selectedOpt?.isCorrect ?? false;

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-zinc-200/70 bg-white p-8 shadow-sm dark:border-zinc-800/70 dark:bg-zinc-950">
      {/* Topic & Difficulty Badge */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <span className="inline-flex items-center rounded-full border border-zinc-200/70 bg-zinc-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-900 dark:text-zinc-300">
          {question.topic}
        </span>
        <span className="inline-flex items-center rounded-full border border-zinc-200/70 bg-zinc-50 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-zinc-600 dark:border-zinc-800/70 dark:bg-zinc-900 dark:text-zinc-300">
          Difficulty: <span className="ml-1 font-bold">{question.difficulty}/5</span>
        </span>
      </div>

      {/* Question Text */}
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 mb-8">
        {question.content}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-8">
        {question.options.map((option) => (
          <button
            key={option.id}
            onClick={() => handleOptionClick(option.id)}
            disabled={submitted}
            className={`w-full p-4 text-left rounded-2xl border-2 transition ${
              selectedOption === option.id
                ? submitted
                  ? option.isCorrect
                    ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                    : "border-red-500 bg-red-50 dark:bg-red-950/20"
                  : "border-zinc-900 bg-zinc-50 dark:border-white dark:bg-zinc-900"
                : submitted && option.isCorrect
                ? "border-green-500 bg-green-50 dark:bg-green-950/20"
                : "border-zinc-200/70 hover:border-zinc-300 dark:border-zinc-800/70 dark:hover:border-zinc-700"
            } ${submitted ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            <p className="font-medium text-zinc-900 dark:text-zinc-100">
              {option.content}
            </p>
          </button>
        ))}
      </div>

      {/* Feedback Message */}
      {submitted && (
        <div
          className={`rounded-2xl border p-4 mb-6 ${
            isCorrect
              ? "border-green-500/30 bg-green-50 text-green-900 dark:border-green-500/20 dark:bg-green-950/20 dark:text-green-300"
              : "border-red-500/30 bg-red-50 text-red-900 dark:border-red-500/20 dark:bg-red-950/20 dark:text-red-300"
          }`}
        >
          <p className="font-semibold">
            {isCorrect ? "✓ Correct!" : "✗ Incorrect"}
          </p>
        </div>
      )}

      {/* Explanation Section */}
      {submitted && (
        <>
          <button
            onClick={handleShowExplanation}
            disabled={loading}
            className="w-full mb-4 px-6 py-3 rounded-full font-semibold text-white transition bg-zinc-900 hover:bg-zinc-800 disabled:bg-zinc-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {loading ? "Loading..." : showExplanation ? "Hide Explanation" : "Show Explanation"}
          </button>

          {showExplanation && explanation && (
            <div className="rounded-2xl border border-zinc-200/70 bg-zinc-50 p-6 mb-6 dark:border-zinc-800/70 dark:bg-zinc-900">
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 mb-3">Explanation</h3>
              <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{explanation}</p>
            </div>
          )}
        </>
      )}

      {/* Submit or Next Button */}
      <button
        onClick={submitted ? handleNextQuestion : handleSubmit}
        disabled={loading}
        className={`w-full px-6 py-3 rounded-full font-semibold transition ${
          submitted
            ? "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            : "bg-zinc-900 text-white hover:bg-zinc-800 disabled:bg-zinc-400 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 dark:disabled:bg-zinc-600"
        }`}
      >
        {loading ? "Loading..." : submitted ? "Next Question" : "Submit Answer"}
      </button>
    </div>
  );
}
