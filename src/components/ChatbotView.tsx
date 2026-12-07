import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Send, Trash2 } from 'lucide-react';
import {
  KNOWLEDGE_CATEGORIES,
  SPACE_KNOWLEDGE_BASE,
  SUGGESTED_QUESTIONS,
  queryAstronexChatbot,
  type KnowledgeCategory,
} from '../data/chatbotEngine';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  category?: string;
  relatedQuestions?: string[];
  timestamp: string;
}

const CHAT_HISTORY_KEY = 'astronex_chat_history_v1';

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome-msg',
  sender: 'bot',
  text: 'Welcome to ASTRONEX AI — Your Gateway to the Universe. I run completely offline on a curated 172-topic space knowledge database covering planets, stars, galaxies, black holes, NASA, ISRO, rockets, and satellites. Ask a question below or pick a topic to begin.',
  category: 'System Archive',
  relatedQuestions: SUGGESTED_QUESTIONS.slice(0, 4),
  timestamp: 'Ready',
};

interface ChatbotViewProps {
  queuedQuestion: string | null;
  onConsumeQueuedQuestion: () => void;
}

export const ChatbotView: React.FC<ChatbotViewProps> = ({
  queuedQuestion,
  onConsumeQueuedQuestion,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(CHAT_HISTORY_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage read failure
    }
    return [WELCOME_MESSAGE];
  });

  const [input, setInput] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<KnowledgeCategory | 'All'>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      // Ignore storage write failure
    }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const sendQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isTyping) return;

    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: nowLabel,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const delayMs = prefersReducedMotion ? 40 : 420;

    typingTimerRef.current = window.setTimeout(() => {
      const response = queryAstronexChatbot(trimmed);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.answer,
        category: response.matchedEntry?.category ?? (response.isFallback ? 'Guidance' : 'General'),
        relatedQuestions: response.relatedQuestions,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, delayMs);
  };

  useEffect(() => {
    if (queuedQuestion && queuedQuestion.trim()) {
      sendQuestion(queuedQuestion);
      onConsumeQueuedQuestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedQuestion]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback copy if clipboard restricted
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  const handleClearChat = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      setIsTyping(false);
    }
    setMessages([WELCOME_MESSAGE]);
    try {
      localStorage.removeItem(CHAT_HISTORY_KEY);
    } catch {
      // Ignore
    }
  };

  const categoryQuestions = useMemo(() => {
    if (activeCategory === 'All') {
      return SUGGESTED_QUESTIONS;
    }
    return SPACE_KNOWLEDGE_BASE.filter((e) => e.category === activeCategory)
      .slice(0, 6)
      .map((e) => e.question);
  }, [activeCategory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Sidebar: Topics & Suggested Prompts */}
      <aside className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-indigo-900/60 dark:bg-[#0D1326] space-y-5">
        <div>
          <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
            Built-in Knowledge Base · {SPACE_KNOWLEDGE_BASE.length} Q&As
          </p>
          <h1 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            ASTRONEX AI Space Assistant
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            Instant rule-based answers with keyword recognition. No API keys or internet required.
          </p>
        </div>

        {/* 14 Topics Selector */}
        <div>
          <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
            Browse 14 Space Topics
          </h2>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                activeCategory === 'All'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#070B18] dark:text-slate-300 dark:hover:bg-indigo-950'
              }`}
            >
              Featured
            </button>
            {KNOWLEDGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#070B18] dark:text-slate-300 dark:hover:bg-indigo-950'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Suggested Prompts */}
        <div className="pt-3 border-t border-slate-200 dark:border-indigo-950">
          <h2 className="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2.5">
            {activeCategory === 'All'
              ? 'Suggested Questions'
              : `${activeCategory} Questions`}
          </h2>
          <div className="space-y-2">
            {categoryQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                className="w-full rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2.5 text-left text-xs font-medium text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-indigo-950 dark:bg-[#080C1B] dark:text-slate-200 dark:hover:border-indigo-700 transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Right Main Chat Console */}
      <section className="lg:col-span-8 flex flex-col rounded-2xl border border-slate-200 bg-white dark:border-indigo-900/60 dark:bg-[#0D1326] h-[640px] sm:h-[680px]">
        {/* Chat Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 dark:border-indigo-950">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Conversation History
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Saved automatically to LocalStorage · {messages.length} messages
            </p>
          </div>

          <button
            type="button"
            onClick={handleClearChat}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-indigo-800 dark:text-slate-200 dark:hover:bg-indigo-950 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Chat
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3.5 ${
                    isUser
                      ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-800 dark:border-indigo-900/60 dark:bg-[#080C1B] dark:text-slate-100'
                  }`}
                >
                  {!isUser && (
                    <div className="mb-1.5 flex items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        ASTRONEX AI · {msg.category ?? 'Space Knowledge'} · {msg.timestamp}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 cursor-pointer"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>

                  {isUser && (
                    <p className="mt-1 text-right text-[11px] text-indigo-100/80">
                      You · {msg.timestamp}
                    </p>
                  )}

                  {!isUser && msg.relatedQuestions && msg.relatedQuestions.length > 0 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-200/80 dark:border-indigo-950">
                      <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                        Related questions:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {msg.relatedQuestions.map((rq) => (
                          <button
                            key={rq}
                            type="button"
                            onClick={() => sendQuestion(rq)}
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-left text-xs font-medium text-slate-700 hover:border-indigo-400 hover:text-indigo-600 dark:border-indigo-900 dark:bg-[#0D1326] dark:text-slate-200 dark:hover:border-indigo-500 transition-colors cursor-pointer"
                          >
                            {rq}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {/* Typing Animation Indicator */}
          {isTyping && (
            <div className="flex items-start">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-indigo-900/60 dark:bg-[#080C1B]">
                <div className="flex items-center gap-1.5">
                  <span className="typing-dot-1 h-2 w-2 rounded-full bg-indigo-500" />
                  <span className="typing-dot-2 h-2 w-2 rounded-full bg-indigo-500" />
                  <span className="typing-dot-3 h-2 w-2 rounded-full bg-indigo-500" />
                  <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                    Searching space archive...
                  </span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(input);
          }}
          className="border-t border-slate-200 p-4 dark:border-indigo-950"
        >
          <div className="flex items-center gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Mars, black holes, Chandrayaan-3, JWST, rockets, or galaxies..."
              aria-label="Ask ASTRONEX AI a space question"
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-indigo-900 dark:bg-[#070B18] dark:text-white dark:focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-45 disabled:cursor-not-allowed transition-all cursor-pointer shrink-0"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};
