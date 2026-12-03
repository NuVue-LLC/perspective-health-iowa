"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { pixelTrack } from "@/components/funnel/MetaPixel";

// Three yes/no taps on one screen. Answers never leave the browser: they only
// decide whether the next page shows the phone number.
// `startEvent` is a pixel event sent once, on the first answer tapped: it marks
// a visitor who engaged, which a page load alone does not.
export function Qualifier({
  questions,
  yesHref,
  noHref,
  cta = "Next",
  startEvent,
  compact = false,
}: {
  questions: string[];
  yesHref: string;
  noHref: string;
  cta?: string;
  startEvent?: string;
  /** Tighter rows on phones, for a page that also carries a headline above the questions. */
  compact?: boolean;
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<(boolean | null)[]>(() => questions.map(() => null));
  const complete = answers.every((a) => a !== null);

  const started = useRef(false);

  const pick = (i: number, v: boolean) => {
    if (startEvent && !started.current) {
      started.current = true;
      pixelTrack(startEvent);
    }
    setAnswers((a) => a.map((x, k) => (k === i ? v : x)));
  };

  return (
    <div className={compact ? "space-y-2 sm:space-y-3" : "space-y-3"}>
      {questions.map((q, i) => (
        <div
          key={q}
          className={`flex items-center justify-between gap-3 rounded-2xl border border-sage-100 bg-white text-left shadow-sm ${compact ? "px-3.5 py-2 sm:px-4 sm:py-3" : "px-4 py-3"}`}
        >
          <p className={`font-medium leading-snug sm:text-lg ${compact ? "text-[15px]" : "text-base"}`}>{q}</p>
          <div className="flex flex-none gap-2">
            {[true, false].map((v) => (
              <button
                key={String(v)}
                type="button"
                aria-pressed={answers[i] === v}
                onClick={() => pick(i, v)}
                className={`${compact ? "h-10 w-[52px] sm:h-11 sm:w-[58px]" : "h-11 w-[58px]"} rounded-full border-2 text-base font-semibold transition ${
                  answers[i] === v
                    ? "border-teal bg-teal text-white"
                    : "border-teal-200 bg-white text-teal-700 hover:border-teal"
                }`}
              >
                {v ? "Yes" : "No"}
              </button>
            ))}
          </div>
        </div>
      ))}
      <button
        type="button"
        disabled={!complete}
        onClick={() => router.push(answers.every(Boolean) ? yesHref : noHref)}
        className={`${compact ? "!mt-3 py-3.5 sm:!mt-5 sm:py-4" : "!mt-5 py-4"} w-full rounded-full bg-purple px-10 text-xl font-semibold text-white shadow-lg shadow-purple/25 transition hover:bg-purple-600 disabled:cursor-not-allowed disabled:bg-[#c9c3cc] disabled:shadow-none sm:w-auto`}
      >
        {cta}
      </button>
    </div>
  );
}
