import React, { useMemo, useState } from 'react';
import { BookOpen, MessageSquare, Search, X } from 'lucide-react';
import { SPACE_GLOSSARY, type GlossaryTerm } from '../data/glossaryData';
import { SPACE_KNOWLEDGE_BASE } from '../data/chatbotEngine';

interface GlossaryViewProps {
  initialQuery?: string;
  onAskChatbot: (question: string) => void;
}

type GlossaryFilter = 'All' | GlossaryTerm['category'] | 'Q&A Archive';

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  initialQuery = '',
  onAskChatbot,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [filter, setFilter] = useState<GlossaryFilter>('All');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingGlossary = useMemo(() => {
    if (filter === 'Q&A Archive') return [];
    return SPACE_GLOSSARY.filter((item) => {
      const matchesCategory = filter === 'All' || item.category === filter;
      const matchesText =
        !normalizedQuery ||
        item.term.toLowerCase().includes(normalizedQuery) ||
        item.definition.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesText;
    });
  }, [filter, normalizedQuery]);

  const matchingQA = useMemo(() => {
    if (filter !== 'All' && filter !== 'Q&A Archive') return [];
    if (!normalizedQuery && filter !== 'Q&A Archive') return [];
    return SPACE_KNOWLEDGE_BASE.filter((entry) => {
      if (!normalizedQuery) return true;
      return (
        entry.question.toLowerCase().includes(normalizedQuery) ||
        entry.answer.toLowerCase().includes(normalizedQuery) ||
        entry.category.toLowerCase().includes(normalizedQuery) ||
        entry.keywords.some((k) => k.toLowerCase().includes(normalizedQuery))
      );
    }).slice(0, 24);
  }, [filter, normalizedQuery]);

  return (
    <div className="space-y-8">
      {/* Search & Filter Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-indigo-900/60 dark:bg-[#0D1326]">
        <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
          Space Knowledge Search & Glossary · 45 Terms + 172 Archive Q&As
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Search Space Knowledge & Astronomy Glossary
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Instantly search definitions, scientific laws, and our built-in 172-topic space archive
          with zero internet or API dependency.
        </p>

        {/* Search Input */}
        <div className="mt-5 relative max-w-2xl">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search terms or topics (e.g. Lagrange, ISRO, Redshift, Europa, JWST)..."
            aria-label="Search space knowledge and glossary"
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-indigo-900 dark:bg-[#070B18] dark:text-white dark:focus:border-indigo-500"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {(
            [
              'All',
              'Astrophysics',
              'Solar System',
              'Spaceflight',
              'Observational',
              'Q&A Archive',
            ] as const
          ).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#070B18] dark:text-slate-300 dark:hover:bg-indigo-950/60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Matching Q&A Archive Results (when searching or Q&A tab active) */}
      {matchingQA.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Space Knowledge Base Matches ({matchingQA.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchingQA.map((entry) => (
              <div
                key={entry.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-indigo-900/60 dark:bg-[#0D1326]"
              >
                <div>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    {entry.category} · Built-in Q&A
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {entry.question}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {entry.answer}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-indigo-950 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onAskChatbot(entry.question)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    Open in Chatbot
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* A-Z Glossary Grid */}
      {filter !== 'Q&A Archive' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-5 w-5 text-indigo-500" />
              Astronomy & Aerospace Glossary ({matchingGlossary.length})
            </h2>
          </div>

          {matchingGlossary.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center dark:border-indigo-900/60 dark:bg-[#0D1326]">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No glossary terms matched "{searchQuery}". Try another keyword or switch to the Q&A
                Archive tab.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {matchingGlossary.map((item) => (
                <article
                  key={item.term}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-indigo-900/60 dark:bg-[#0D1326]"
                >
                  <div>
                    <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
                      {item.term}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.definition}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-indigo-950 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onAskChatbot(`What is ${item.term}?`)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer"
                    >
                      <MessageSquare className="h-3.5 w-3.5" />
                      Ask Chatbot
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
