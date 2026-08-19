import { useState } from "react";
import { Lightbulb } from "lucide-react";

const learningQuestions = [
  {
    question: "What is one helpful way to learn about a difficult part of history?",
    options: [
      { label: "Read with a trusted adult and take a break if you need one.", correct: true },
      { label: "Try to remember every detail all at once.", correct: false },
      { label: "Avoid asking any questions.", correct: false },
    ],
    explanation: "That is a caring way to learn. A trusted adult can help answer questions, and it is always okay to pause.",
  },
  {
    question: "Who helped on September 11 and afterward?",
    options: [
      { label: "Only people with one kind of job.", correct: false },
      { label: "Many people, including first responders, medical workers, volunteers, and neighbors.", correct: true },
      { label: "No one could help at all.", correct: false },
    ],
    explanation: "Many kinds of people helped in many different ways. Remembering helpers is an important part of this history.",
  },
  {
    question: "What is fair to remember about the attackers?",
    options: [
      { label: "Their actions were their responsibility; it is wrong to blame a whole religion or group.", correct: true },
      { label: "An entire religion should be blamed for their actions.", correct: false },
      { label: "History does not need careful facts.", correct: false },
    ],
    explanation: "Exactly. A small terrorist group made harmful choices. Learning history means being fair and not blaming innocent people.",
  },
];

export default function HistoryKnowledgeCheck() {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  return (
    <section aria-labelledby="learning-check" className="mt-12 rounded-3xl border border-teal-200 bg-teal-50 p-6 md:p-8">
      <div className="flex gap-3">
        <Lightbulb className="mt-1 h-6 w-6 shrink-0 text-teal-700" />
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-800">Learn together</p>
          <h2 id="learning-check" className="mt-2 text-2xl font-bold text-slate-900" style={{ fontFamily: "'Playfair Display', serif" }}>A gentle knowledge check</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">There is no score. Choose the answer that feels most caring and accurate, then read the explanation together.</p>
        </div>
      </div>
      <div className="mt-6 space-y-6">
        {learningQuestions.map((item, questionIndex) => {
          const answer = answers[questionIndex];
          const answered = answer !== undefined;
          return (
            <fieldset key={item.question} className="rounded-2xl border border-white bg-white p-5 shadow-sm">
              <legend className="px-1 text-base font-bold text-slate-900">{questionIndex + 1}. {item.question}</legend>
              <div className="mt-4 space-y-2">
                {item.options.map((option, optionIndex) => {
                  const selected = answer === optionIndex;
                  const showCorrect = answered && option.correct;
                  const showTryAgain = selected && !option.correct;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setAnswers(previous => ({ ...previous, [questionIndex]: optionIndex }))}
                      className={`block w-full rounded-xl border px-4 py-3 text-left text-sm leading-relaxed transition ${showCorrect ? "border-teal-500 bg-teal-50 text-teal-950" : showTryAgain ? "border-amber-300 bg-amber-50 text-amber-950" : selected ? "border-slate-400 bg-slate-50 text-slate-900" : "border-slate-200 text-slate-700 hover:border-teal-300 hover:bg-teal-50/50"}`}
                      aria-pressed={selected}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
              {answered && <p role="status" className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700"><strong>{item.options[answer].correct ? "You found it." : "Let’s look again."}</strong> {item.explanation}</p>}
            </fieldset>
          );
        })}
      </div>
    </section>
  );
}
