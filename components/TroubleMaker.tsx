import React from 'react';
import { Language } from '../App';
import { COLORS, TYPOGRAPHY } from '../styles';

interface TroubleMakerProps {
  language: Language;
}

// Trouble Maker: four "trouble" levels as cards in the site's card style (same as Eye Care).
// Whichever card you pick, it opens the game: a self-contained page in
// public/trouble-maker-app/ (the crystal ball that hands out a trouble each day).
// Full file name, not just the folder: the Vite dev server doesn't serve folder indexes.
const GAME_PATH = '/trouble-maker-app/index.html';

const LEVELS: {
  key: string;
  icon: string;
  name: Record<Language, string>;
  line: Record<Language, string>;
}[] = [
  {
    key: 'small',
    icon: '◔',
    name: { en: 'Small Trouble', zh: '小麻烦' },
    line: {
      en: 'A little twist, just enough to break the boredom.',
      zh: '一点点意外，刚好打破无聊。',
    },
  },
  {
    key: 'medium',
    icon: '◑',
    name: { en: 'Medium Trouble', zh: '中麻烦' },
    line: { en: 'Trouble that takes some thinking.', zh: '需要动点脑筋的麻烦。' },
  },
  {
    key: 'big',
    icon: '●',
    name: { en: 'Big Trouble', zh: '大麻烦' },
    line: { en: "Only if you're ready.", zh: '准备好了再来。' },
  },
  {
    key: 'story',
    icon: '✦',
    name: { en: 'Story Trouble', zh: '剧情麻烦' },
    line: {
      en: 'Trouble with a story, unfolding step by step.',
      zh: '有剧情的麻烦，一步步展开。',
    },
  },
];

const SLOGAN: Record<Language, string> = {
  en: 'Life boring? Get into Trouble.',
  zh: '生活太无聊？来找点麻烦！',
};

const TroubleMaker: React.FC<TroubleMakerProps> = ({ language }) => {
  const tr = (text: Record<Language, string>) => (language === 'en' ? text.en : text.zh);

  return (
    <div className="w-full max-w-4xl mx-auto px-6 pb-8">
      {/* Same style and place as the Gallery intro */}
      <div className="mb-12 text-center">
        <p className={`${TYPOGRAPHY.body} ${COLORS.gray500}`}>{tr(SLOGAN)}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {LEVELS.map((level) => (
          <a
            key={level.key}
            href={GAME_PATH}
            className="group block p-6 rounded-xl transition-all duration-300 text-left bg-white dark:bg-dark-surface border-2 border-gray-100 dark:border-dark-border hover:border-coral hover:shadow-lg hover:-translate-y-0.5 focus-visible:border-coral focus-visible:outline-none"
          >
            <div
              aria-hidden="true"
              className={`text-4xl mb-4 transition-colors duration-300 ${COLORS.gray400} group-hover:text-coral group-focus-visible:text-coral`}
            >
              {level.icon}
            </div>
            <h3 className={`${TYPOGRAPHY.cardTitle} ${COLORS.gray900} mb-2`}>{tr(level.name)}</h3>
            <p className={`text-sm ${COLORS.gray600} leading-relaxed`}>{tr(level.line)}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default TroubleMaker;
