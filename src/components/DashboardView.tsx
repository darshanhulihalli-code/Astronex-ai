import React from 'react';
import { ArrowRight, BookOpen, Compass, HelpCircle, MessageSquare, Orbit, Rocket } from 'lucide-react';
import type { AppSection } from './TopNav';
import { SPACE_KNOWLEDGE_BASE, SUGGESTED_QUESTIONS } from '../data/chatbotEngine';

interface DashboardViewProps {
  onNavigate: (section: AppSection) => void;
  onAskChatbot: (question: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigate,
  onAskChatbot,
}) => {
  return (
    <div className="space-y-10">
      {/* Hero Split */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="p-6 sm:p-10 lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                ASTRONEX AI · Interactive Space Knowledge Platform
              </p>
              <h1
                className="mt-3 font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.35rem)',
                  textWrap: 'balance',
                }}
              >
                Your Gateway to the Universe.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Explore planets, stars, black holes, NASA and ISRO missions, and astrophysics
                through an instant built-in 172-topic space chatbot, interactive planetary
                comparator, mission dossiers, and science quizzes.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('chatbot')}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-all shadow-sm cursor-pointer"
                >
                  <MessageSquare className="h-4 w-4" />
                  Launch Space Chatbot
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('solar-system')}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-indigo-800 dark:bg-[#080C1B] dark:text-slate-100 dark:hover:bg-indigo-950/60 transition-colors cursor-pointer"
                >
                  <Orbit className="h-4 w-4 text-indigo-500" />
                  Explore Solar System
                </button>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                  Quick questions to try right now:
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.slice(0, 3).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onAskChatbot(q)}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-indigo-950 dark:bg-[#080C1B] dark:text-slate-300 dark:hover:border-indigo-700 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="relative min-h-[280px] lg:col-span-6 bg-gradient-to-br from-blue-950 via-indigo-950 to-violet-950">
            <img
              src="/src/assets/images/hero_deep_cosmos_1796645509218.jpg"
              alt="Spiral galaxy and cosmic nebula illustration in blue and violet"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end p-6">
              <div>
                <p className="text-xs font-mono text-indigo-200">
                  Built-in Offline Archive · Zero API Keys Required
                </p>
                <p className="mt-1 font-display text-lg font-semibold text-white">
                  Instant Space Knowledge & Exploratory Tools
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Capability Strip */}
      <section aria-label="Platform Overview Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Chatbot Knowledge Base',
            value: `${SPACE_KNOWLEDGE_BASE.length} Q&A Pairs`,
            detail: '14 space & astrophysics topics',
            action: () => onNavigate('chatbot'),
          },
          {
            label: 'Solar System Explorer',
            value: '19 Worlds',
            detail: 'Sun, 8 planets, 5 moons, 5 dwarfs',
            action: () => onNavigate('solar-system'),
          },
          {
            label: 'Space Mission Archive',
            value: '7 Expeditions',
            detail: 'NASA & ISRO landmark missions',
            action: () => onNavigate('missions'),
          },
          {
            label: 'Quizzes & Glossary',
            value: '30 MCQs · 45 Terms',
            detail: 'Instant feedback & LocalStorage scores',
            action: () => onNavigate('quizzes'),
          },
        ].map((stat) => (
          <button
            key={stat.label}
            type="button"
            onClick={stat.action}
            className="group rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:border-indigo-400 dark:border-indigo-900/60 dark:bg-[#0D1326] dark:hover:border-indigo-600 cursor-pointer"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="mt-1.5 font-display text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{stat.detail}</p>
          </button>
        ))}
      </section>

      {/* Featured Visual Modules */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Interactive Modules
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Navigate the Cosmos
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Solar System */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326] flex flex-col">
            <div className="relative h-52 bg-slate-950">
              <img
                src="/src/assets/images/solar_system_panorama_1796645508253.jpg"
                alt="Solar System planets in orbit around the Sun"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                <span className="text-xs font-mono text-indigo-200">
                  Sun · 8 Planets · Dwarf Planets · Major Moons
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Solar System Explorer & Planet Comparator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Examine planetary temperatures, gravity, atmospheric gases, and compare any two
                  celestial bodies side by side with interactive visual scales.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('solar-system')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer self-start"
              >
                <Compass className="h-4 w-4" />
                Open Solar System Explorer
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* Card 2: Space Missions (JWST + Chandrayaan) */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326] flex flex-col">
            <div className="relative h-52 grid grid-cols-2 bg-slate-950">
              <img
                src="/src/assets/images/jwst_deep_space_1796645507429.jpg"
                alt="James Webb Space Telescope illustration"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <img
                src="/src/assets/images/chandrayaan_lunar_orbit_1796645508384.jpg"
                alt="Lunar lander orbiting the Moon south pole"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                <span className="text-xs font-mono text-indigo-200">
                  Apollo 11 · Voyager · JWST · Chandrayaan · Mangalyaan · Aditya-L1 · Gaganyaan
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Space Mission Explorer
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Dive into complete dossiers on historic NASA and ISRO expeditions—objectives,
                  launch vehicles, milestones, and key scientific breakthroughs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('missions')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer self-start"
              >
                <Rocket className="h-4 w-4" />
                Explore Space Missions
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* Card 3: Deep Space Astrophysics & Chatbot */}
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326] flex flex-col">
            <div className="relative h-52 bg-slate-950">
              <img
                src="/src/assets/images/black_hole_accretion_1796645507956.jpg"
                alt="Supermassive black hole accretion disk visualization"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5">
                <span className="text-xs font-mono text-indigo-200">
                  Black Holes · Nebulae · Galaxies · Rockets · Space Tech
                </span>
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Astrophysics & Rule-Based Space Chatbot
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Ask questions about event horizons, Hawking radiation, pulsars, nebulae, and
                  cryogenic rockets with instant keyword-matched answers and chat history.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onAskChatbot('How do black holes form?')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer self-start"
              >
                <MessageSquare className="h-4 w-4" />
                Ask about Black Holes
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          {/* Card 4: Quizzes & Glossary */}
          <article className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-indigo-900/60 dark:bg-[#0D1326] flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Interactive Learning & Reference
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                Space Quizzes & A–Z Glossary Search
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Challenge yourself across three curated 10-question quizzes (Solar System,
                Astronomy, and Space Missions) or search 45 essential aerospace terms and all 172
                knowledge entries.
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { title: 'Solar System', count: '10 Qs' },
                  { title: 'Astronomy', count: '10 Qs' },
                  { title: 'Missions', count: '10 Qs' },
                ].map((q) => (
                  <div
                    key={q.title}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-indigo-950 dark:bg-[#080C1B]"
                  >
                    <p className="text-xs font-semibold text-slate-900 dark:text-white">
                      {q.title}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      {q.count}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('quizzes')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer"
              >
                <HelpCircle className="h-4 w-4" />
                Start a Quiz
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('glossary')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                Browse Glossary
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              About ASTRONEX AI
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Self-Contained Cosmic Knowledge Platform
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              ASTRONEX AI ("Your Gateway to the Universe") is engineered as a 100% client-side
              educational space portal. Every chatbot answer, planetary dataset, mission archive,
              glossary definition, and quiz runs natively in the browser without external APIs,
              API keys, or backend databases. Your chat history, quiz high scores, and theme
              preference are stored privately in your browser’s LocalStorage.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            {[
              { title: 'Zero API Keys', desc: '100% offline rule-based knowledge engine' },
              { title: 'LocalStorage', desc: 'Saves chat history, scores & theme' },
              { title: '14 Space Topics', desc: 'From Solar System to ISRO & NASA' },
              { title: 'Verified Reference', desc: 'Curated educational astronomy data' },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-indigo-950 dark:bg-[#080C1B]"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
