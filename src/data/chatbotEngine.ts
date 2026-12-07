import { KNOWLEDGE_BASE_PART_1, type KnowledgeCategory, type KnowledgeEntry } from './knowledgeBasePart1';
import { KNOWLEDGE_BASE_PART_2 } from './knowledgeBasePart2';

export type { KnowledgeCategory, KnowledgeEntry };

export const SPACE_KNOWLEDGE_BASE: KnowledgeEntry[] = [
  ...KNOWLEDGE_BASE_PART_1,
  ...KNOWLEDGE_BASE_PART_2,
];

export const KNOWLEDGE_CATEGORIES: KnowledgeCategory[] = [
  'Solar System',
  'Planets',
  'Stars',
  'Galaxies',
  'Black Holes',
  'Nebulae',
  'NASA',
  'ISRO',
  'Space Missions',
  'Satellites',
  'Astronauts',
  'Rockets',
  'Space Technology',
  'Astronomy',
];

export const SUGGESTED_QUESTIONS: string[] = [
  'Why is Venus hotter than Mercury?',
  'What did Chandrayaan-3 achieve?',
  'How do black holes form?',
  'Where are Voyager 1 and 2 today?',
  'What makes JWST special?',
  'What is Aditya-L1 studying?',
  'How do rockets work in a vacuum?',
  'What is the Milky Way galaxy?',
];

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'do', 'does', 'did',
  'what', 'which', 'who', 'whom', 'where', 'when', 'why', 'how',
  'in', 'on', 'at', 'of', 'for', 'to', 'from', 'by', 'with', 'about',
  'and', 'or', 'can', 'could', 'would', 'should', 'tell', 'me', 'explain',
  'please', 'know', 'there', 'it', 'its', 'they', 'their', 'this', 'that',
]);

const SYNONYMS: Record<string, string[]> = {
  moon: ['lunar', 'luna'],
  sun: ['solar', 'helios'],
  mars: ['martian', 'red planet'],
  spacecraft: ['probe', 'orbiter', 'lander', 'rover'],
  galaxy: ['galaxies', 'galactic'],
  planet: ['planets', 'planetary'],
  star: ['stars', 'stellar'],
  nasa: ['national aeronautics'],
  isro: ['indian space'],
  webb: ['jwst', 'james webb'],
  mom: ['mangalyaan', 'mars orbiter mission'],
  chandrayan: ['chandrayaan'],
  gaganyan: ['gaganyaan'],
  astronaut: ['astronauts', 'cosmonaut', 'vyomnaut'],
  rocket: ['rockets', 'launch vehicle', 'launcher'],
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9*\-\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalizeText(text)
    .split(' ')
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

export interface ChatbotResponse {
  answer: string;
  matchedEntry?: KnowledgeEntry;
  relatedQuestions: string[];
  isFallback: boolean;
}

export function queryAstronexChatbot(rawInput: string): ChatbotResponse {
  const cleaned = normalizeText(rawInput);

  if (!cleaned) {
    return {
      answer:
        'Please enter a question about planets, stars, galaxies, black holes, NASA, ISRO, rockets, or space missions.',
      relatedQuestions: SUGGESTED_QUESTIONS.slice(0, 4),
      isFallback: true,
    };
  }

  // Handle conversational greetings
  if (/^(hi|hello|hey|greetings|good morning|good evening|namaste)\b/.test(cleaned)) {
    return {
      answer:
        'Greetings! I am ASTRONEX AI, built on an offline archive of over 170 verified astronomy and spaceflight entries. Ask me anything about the Solar System, black holes, NASA, ISRO missions, rockets, or satellites.',
      relatedQuestions: SUGGESTED_QUESTIONS.slice(0, 4),
      isFallback: false,
    };
  }

  // Handle gratitude
  if (/^(thanks|thank you|thx|awesome|great|nice)\b/.test(cleaned)) {
    return {
      answer:
        'You are welcome! Feel free to ask another question about the cosmos, or explore the Solar System Explorer, Space Missions, and Quizzes.',
      relatedQuestions: SUGGESTED_QUESTIONS.slice(4, 8),
      isFallback: false,
    };
  }

  // Handle explicit live/real-time requests honestly
  if (
    /\b(live|real-?time|today|right now|current weather|tonight sky|breaking news)\b/.test(cleaned)
  ) {
    return {
      answer:
        'ASTRONEX AI operates completely offline using a built-in scientific knowledge base and does not fetch live telemetry or real-time space news. However, I can answer over 170 foundational questions about planets, space missions, NASA, ISRO, black holes, and astrophysics.',
      relatedQuestions: [
        'Where are Voyager 1 and 2 today?',
        'What is Aditya-L1?',
        'Why was Chandrayaan-3 historic?',
        'What makes JWST special?',
      ],
      isFallback: false,
    };
  }

  const inputTokens = tokenize(rawInput);
  const expandedTokens = new Set<string>(inputTokens);

  for (const token of inputTokens) {
    if (SYNONYMS[token]) {
      for (const syn of SYNONYMS[token]) {
        expandedTokens.add(syn);
      }
    }
  }

  const scored = SPACE_KNOWLEDGE_BASE.map((entry) => {
    let score = 0;
    const normQuestion = normalizeText(entry.question);
    const normAnswer = normalizeText(entry.answer);
    const normCategory = normalizeText(entry.category);

    // Exact or near-exact question substring match
    if (normQuestion === cleaned) {
      score += 100;
    } else if (normQuestion.includes(cleaned) && cleaned.length > 5) {
      score += 45;
    }

    // Keyword phrase hits
    for (const kw of entry.keywords) {
      const normKw = normalizeText(kw);
      if (cleaned.includes(normKw)) {
        score += normKw.includes(' ') ? 26 : 16;
      } else {
        for (const tok of expandedTokens) {
          if (normKw === tok) {
            score += 12;
          } else if (normKw.includes(tok) && tok.length >= 4) {
            score += 6;
          }
        }
      }
    }

    // Category match boost
    if (cleaned.includes(normCategory)) {
      score += 10;
    }

    // Question & answer token overlap
    const questionTokens = new Set(tokenize(entry.question));
    for (const tok of expandedTokens) {
      if (questionTokens.has(tok)) {
        score += 8;
      } else if (normAnswer.includes(tok) && tok.length >= 4) {
        score += 2;
      }
    }

    return { entry, score };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];

  if (!best || best.score < 12) {
    // Helpful topic-aware fallback
    const fallbackSuggestions = scored.slice(0, 3).map((item) => item.entry.question);
    return {
      answer:
        'I could not find an exact match for that phrasing in my built-in 172-topic space database. Try asking using specific terms like "Jupiter", "Chandrayaan-3", "Black Hole", "James Webb", "ISRO", or pick one of the related questions below.',
      relatedQuestions:
        fallbackSuggestions.length > 0 ? fallbackSuggestions : SUGGESTED_QUESTIONS.slice(0, 4),
      isFallback: true,
    };
  }

  const related = scored
    .filter((item) => item.entry.id !== best.entry.id)
    .filter((item) => item.entry.category === best.entry.category || item.score >= 10)
    .slice(0, 3)
    .map((item) => item.entry.question);

  return {
    answer: best.entry.answer,
    matchedEntry: best.entry,
    relatedQuestions: related.length > 0 ? related : SUGGESTED_QUESTIONS.slice(0, 3),
    isFallback: false,
  };
}
