"use client";

import { useRef, useState } from "react";
import type { QuizQuestion } from "@/lib/types";
import { IconCheck, IconClose } from "@/components/icons";

export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const top = useRef<HTMLParagraphElement>(null);

  const q = questions[current];
  const locked = selected !== null;
  const correct = selected === q.answer;

  const choose = (i: number) => {
    if (locked) return;
    setSelected(i);
    if (i === q.answer) setScore((s) => s + 1);
  };
  const next = () => {
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
      setSelected(null);
      requestAnimationFrame(() => top.current?.focus());
    } else setDone(true);
  };
  const restart = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setDone(false);
  };

  if (done) {
    const great = score / questions.length > 0.6;
    return (
      <div className="expand flex flex-wrap items-center gap-6" role="status">
        <p className="pop text-6xl font-bold tracking-tight">
          {score}
          <span className="text-muted">/{questions.length}</span>
        </p>
        <div className="min-w-[200px] flex-1">
          <p className="text-lg font-semibold">
            {great ? "Bagus, konsepnya sudah nempel." : "Belum apa-apa. Baca lagi bagian intinya, lalu coba sekali lagi."}
          </p>
          <button onClick={restart} className="btn btn-ghost btn-sm mt-4">
            Ulangi soal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div key={current} className="expand">
      <p className="mb-3 flex items-center gap-3 text-sm text-muted">
        Soal {current + 1} dari {questions.length}
        <span className="flex gap-1" aria-hidden="true">
          {questions.map((_, i) => (
            <i key={i} className={`h-1.5 w-7 rounded-full ${i <= current ? "bg-accent" : "bg-track"}`} />
          ))}
        </span>
      </p>
      <p ref={top} tabIndex={-1} className="mb-5 text-lg font-semibold leading-snug outline-none">
        {q.q}
      </p>
      <div className="grid gap-2.5">
        {q.options.map((opt, i) => {
          const right = locked && i === q.answer;
          const wrong = locked && i === selected && !correct;
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              aria-disabled={locked}
              className={`flex min-h-[52px] items-center gap-3.5 rounded-xl border-[1.5px] px-4 py-3 text-left text-[15.5px] leading-snug transition-[border-color,opacity,transform] duration-300 ease-out ${
                right
                  ? "border-ok bg-ok/10"
                  : wrong
                    ? "shake border-bad bg-bad/10"
                    : locked
                      ? "cursor-default opacity-55"
                      : "hover:translate-x-1.5 hover:border-ink"
              }`}
            >
              <span
                className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg text-[13px] font-bold ${
                  right ? "bg-ok text-surface" : wrong ? "bg-bad text-surface" : "bg-track"
                }`}
              >
                {right ? <IconCheck width={15} height={15} /> : wrong ? <IconClose width={15} height={15} /> : "ABCD"[i]}
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {locked && (
          <div className="expand mt-5">
            <p className="text-[15.5px] leading-relaxed">
              <b className={correct ? "text-ok" : "text-bad"}>{correct ? "Benar. " : "Belum tepat. "}</b>
              {q.explain}
            </p>
            <button onClick={next} className="btn btn-primary mt-4">
              {current + 1 < questions.length ? "Soal berikutnya" : "Lihat hasil"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
