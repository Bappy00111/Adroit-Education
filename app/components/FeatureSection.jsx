// app/components/FeatureSection.jsx
"use client";
import { useMemo, useState } from "react";

const TABS = [
  {
    id: "strategy",
    label: "Strategy",
    titleStrong: "STRATEGY",
    titleRest: " BRAINSTORM",
    copy: [
      "How should you pursue your interests? How will you convince your dream college that you have the ability to lead others and catalyst change?",
      "Adroit Strategists will help you craft your own personal brand aligning your overall niche theme of the application.",
      "We’ll advise you in selecting the right extracurriculars, help you form your professional network and engage you in the perfect opportunities for you to build relevant skills and experiences alongside having a global impact.",
    ],
    chips: [
      "Profile Theme-Wise Activity Suggestions",
      "Capstone Projects",
      "Research Projects",
      "Non-Profit Organizations",
    ],
  },
  {
    id: "testprep",
    label: "Test Preparation",
    titleStrong: "TEST",
    titleRest: " PREPARATION",
    copy: [
      "Standardized Test Scores are crucial to demonstrate your academic prowess, comprehension skills and problem-solving abilities.",
      `Adroit's Critical Reading Program “Artemis” helps you build a reading habit, follow structured practice, and craft an exam-day strategy.`,
      "Majority of our students end up with a SAT Score of 1530+.",
    ],
    chips: [
      "Artemis: Critical Reading Program",
      "SAT Guidelines & Resources",
      "IELTS and TOEFL",
      "Mathematical Problem Solving",
    ],
  },
  {
    id: "writing",
    label: "Writing and Application",
    titleStrong: "APPLICATION",
    titleRest: " PREPARATION",
    copy: [
      "What gives you purpose? What challenges have you overcome? Which experiences shaped you? Most importantly—who are you?",
      "Colleges care about your motivations, ambitions, and setbacks that built your character.",
      "Our creative team runs workshops and 1:1 support so you present your most authentic self with growth, compassion and resilience.",
    ],
    chips: [
      "Activities & Honors List",
      "Personal Essay Brainstorming",
      "Storytelling Workshops",
      "Essay Review & Feedbacks",
    ],
  },
  {
    id: "aid",
    label: "College Selection and Financial Aid",
    titleStrong: "COLLEGE",
    titleRest: " SELECTION & AID",
    copy: [
      "The cost of higher education is a big worry. Elite colleges have high sticker prices but also generous aid.",
      "We evaluate college options within your range using data-backed analysis.",
      "We guide financial-aid applications, documents, and even negotiating awards—making the journey affordable and less stressful.",
    ],
    chips: [
      "Realistic College List",
      "Directions for CSS/ISFAA",
      "Scholarship Guidelines",
      "Financial Award-Negotiating",
    ],
  },
];

export default function FeatureTabs() {
  const [active, setActive] = useState("strategy");
  const tab = useMemo(() => TABS.find((t) => t.id === active) || TABS[0], [active]);

  return (
    <section className="w-full ">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Pills */}
        <div className="flex flex-wrap gap-4 mb-6">
          {TABS.map((t) => {
            const isActive = t.id === active;
            return (
              <button
                key={t.id}
                onClick={() => setActive(t.id)}
                className={[
                  "rounded-2xl px-5 py-3 text-base font-extrabold transition shadow-sm",
                  "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#e4792c]",
                  isActive
                    ? "bg-[#e4792c] text-white"
                    : "bg-[#f3e3db] text-[#e4792c] hover:bg-[#efd6c8]",
                ].join(" ")}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Panel card */}
        <div className="rounded-[26px] bg-white ring-1 ring-black/10 shadow-lg p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: copy */}
            <div>
              <h4 className="text-2xl sm:text-3xl font-semibold tracking-[.14em] text-slate-900">
                <span className="font-extrabold">{tab.titleStrong}</span>
                <span className="tracking-normal">{tab.titleRest}</span>
              </h4>

              <div className="mt-6 space-y-5">
                {tab.copy.map((p, i) => (
                  <p key={i} className="text-slate-700 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {tab.chips.map((c, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center rounded-md bg-slate-100 text-slate-800 px-4 py-2 text-sm font-semibold shadow-sm"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: abstract shapes */}
            <div className="relative h-[360px] sm:h-[420px]">
              <div className="absolute -top-6 left-0 w-1/2 h-20 bg-[#e17f00] rounded-tl-[18px]" />
              <div className="absolute top-8 right-0 w-[88%] h-[78%] bg-[#97664e]" />
              <div className="absolute top-24 left-[38%] w-1/3 h-60 bg-white" />
              <div className="absolute top-[210px] left-[36%] w-[70px] h-[230px] bg-[#97664e]" />
              <div className="absolute bottom-0 left-[38%] right-0 h-16 bg-[#e17f00] rounded-br-[18px]" />
              <div className="absolute bottom-6 right-6 text-5xl sm:text-6xl font-extrabold text-white/95 select-none">
                strategy<span className="text-white/95">.</span>
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-[18px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
