import React, { useEffect, useState } from 'react';
import { Moon, Search, Sun } from 'lucide-react';
import { StarfieldBackground } from './components/StarfieldBackground';
import { TopNav, type AppSection } from './components/TopNav';
import { DashboardView } from './components/DashboardView';
import { SolarSystemView } from './components/SolarSystemView';
import { MissionsView } from './components/MissionsView';
import { QuizView } from './components/QuizView';
import { GlossaryView } from './components/GlossaryView';
import { ChatbotView } from './components/ChatbotView';

const THEME_KEY = 'astronex_theme';

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>('dashboard');
  const [queuedQuestion, setQueuedQuestion] = useState<string | null>(null);
  const [quickSearch, setQuickSearch] = useState<string>('');
  const [glossaryInitialQuery, setGlossaryInitialQuery] = useState<string>('');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAskChatbot = (question: string) => {
    setQueuedQuestion(question);
    setActiveSection('chatbot');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setGlossaryInitialQuery(quickSearch);
    setActiveSection('glossary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100">
      <StarfieldBackground />

      <TopNav activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Workspace Toolbar: Tagline + Quick Knowledge Search + Dark/Light Mode Switch */}
      <div className="relative z-10 border-b border-slate-200/70 bg-white/60 backdrop-blur-sm dark:border-indigo-950/70 dark:bg-[#070B18]/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-slate-600 dark:text-indigo-200/80">
            ASTRONEX AI — Your Gateway to the Universe.
          </p>

          <div className="flex items-center gap-2.5">
            <form onSubmit={handleQuickSearchSubmit} className="relative hidden sm:block">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search space knowledge..."
                aria-label="Quick search space knowledge"
                className="w-56 rounded-lg border border-slate-300/90 bg-white/90 py-1.5 pl-8 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-indigo-900 dark:bg-[#0D1326] dark:text-slate-100"
              />
            </form>

            <button
              type="button"
              onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-indigo-900 dark:bg-[#0D1326] dark:text-slate-200 dark:hover:bg-indigo-950/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-600" />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {activeSection === 'dashboard' && (
          <DashboardView onNavigate={handleNavigate} onAskChatbot={handleAskChatbot} />
        )}
        {activeSection === 'solar-system' && (
          <SolarSystemView onAskChatbot={handleAskChatbot} />
        )}
        {activeSection === 'missions' && (
          <MissionsView onAskChatbot={handleAskChatbot} />
        )}
        {activeSection === 'quizzes' && <QuizView />}
        {activeSection === 'glossary' && (
          <GlossaryView
            key={glossaryInitialQuery}
            initialQuery={glossaryInitialQuery}
            onAskChatbot={handleAskChatbot}
          />
        )}
        {activeSection === 'chatbot' && (
          <ChatbotView
            queuedQuestion={queuedQuestion}
            onConsumeQueuedQuestion={() => setQueuedQuestion(null)}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="relative z-10 border-t border-slate-200/80 bg-white/70 backdrop-blur-sm dark:border-indigo-950/80 dark:bg-[#070B18]/75">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6 lg:px-8 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-display font-semibold text-slate-800 dark:text-slate-200">
              ASTRONEX AI
            </span>{' '}
            · Your Gateway to the Universe · Curated offline space education platform
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('dashboard')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Dashboard
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('chatbot')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Chatbot
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('solar-system')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Solar System
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('missions')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Missions
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('quizzes')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Quizzes
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('glossary')}
              className="hover:text-indigo-600 dark:hover:text-indigo-300 cursor-pointer"
            >
              Glossary
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
