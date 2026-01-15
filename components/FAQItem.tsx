"use client";
import { useState } from "react";

interface Props {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 pb-4">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center text-left font-medium text-gray-800 hover:text-orange-500 transition"
      >
        {question}
        <span
          className={`transition-transform duration-300 ${
            open ? "rotate-180 text-orange-500" : ""
          }`}
        >
          ▾
        </span>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open && answer ? "max-h-40 mt-3" : "max-h-0"
        }`}
      >
        <p className="text-sm text-gray-500 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}
