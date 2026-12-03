import React from 'react';
import { Language } from '../App';
import { COLORS, TYPOGRAPHY } from '../styles';

interface TroubleMakerProps {
  language: Language;
}

// Trouble Maker: four "trouble" level cards. Layout: tag + level dots, name, one line,
// and a footer; text sizes match the site's other cards (Eye Care): name = cardTitle,
// line = text-sm. Whichever card you pick, it opens the game: a self-contained page in
// public/trouble-maker-app/ (the crystal ball that hands out troubles).
// Full file name, not just the folder: the Vite dev server doesn't serve folder indexes.
const GAME_PATH = '/trouble-maker-app/index.html';

const LEVELS: {
  key: string;
  meter: number; // filled dots, 0 = story card (✦ instead)
  tag: Record<Language, string>;
  name: Record<Language, string>;
  line: Record<Language, string>;
}[] = [
  {
    key: 'small',
    meter: 1,
    tag: { en: 'Level 1', zh: '第 1 级' },
    name: { en: 'Small Trouble', zh: '小麻烦' },
    line: {
      en: 'A little twist, just enough to break the boredom.',
      zh: '一点点意外，刚好打破无聊。',
    },
  },
  {
    key: 'medium',
    meter: 2,
    tag: { en: 'Level 2', zh: '第 2 级' },
    name: { en: 'Medium Trouble', zh: '中麻烦' },
    line: { en: 'Trouble that takes some thinking.', zh: '需要动点脑筋的麻烦。' },
  },
  {
    key: 'big',
    meter: 3,
    tag: { en: 'Level 3', zh: '第 3 级' },
    name: { en: 'Big Trouble', zh: '大麻烦' },
    line: { en: "Only if you're ready.", zh: '准备好了再来。' },
  },
  {
    key: 'story',
    meter: 0,
    tag: { en: 'Special', zh: '特别款' },
    name: { en: 'Story Trouble', zh: '剧情麻烦' },
    line: {
      en: 'Trouble with a story, unfolding step by step.',
      zh: '有剧情的麻烦，一步步展开。',
    },
  },
];

const TEXT = {
  slogan: { en: 'Life boring? Get into Trouble.', zh: '生活太无聊？来找点麻烦！' },
  open: { en: 'Open the crystal ball →', zh: '打开水晶球 →' },
};

const TroubleMaker: React.FC<TroubleMakerProps> = ({ language }) => {
  const tr = (text: Record<Language, string>) => (language === 'en' ? text.en : text.zh);

  return (
    <div className="w-full pb-8">
      {/* Same style, place and full width as the Gallery intro */}
      <div className="mb-12 text-center">
        <p className={`${TYPOGRAPHY.body} ${COLORS.gray500}`}>{tr(TEXT.slogan)}</p>
      </div>

      <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {LEVELS.map((level) => (
          <a
            key={level.key}
            href={GAME_PATH}
            className="group block text-left rounded-xl overflow-hidden bg-white dark:bg-dark-surface border-2 border-gray-100 dark:border-dark-border transition-all duration-300 hover:border-coral hover:shadow-lg hover:-translate-y-0.5 focus-visible:border-coral focus-visible:outline-none"
          >
            <div className="p-6">
              <div className="flex items-center justify-between gap-4 mb-3">
                <p
                  className={`${TYPOGRAPHY.extraSmall} transition-colors duration-300 ${COLORS.gray400} group-hover:text-coral group-focus-visible:text-coral`}
                >
                  {tr(level.tag)}
                </p>
                <Meter filled={level.meter} />
              </div>
              <h3 className={`${TYPOGRAPHY.cardTitle} ${COLORS.gray900} mb-2`}>{tr(level.name)}</h3>
              <p className={`text-sm ${COLORS.gray600} leading-relaxed`}>{tr(level.line)}</p>
            </div>
            <div className="px-6 py-3 border-t border-gray-100 dark:border-dark-border">
              <p
                className={`${TYPOGRAPHY.extraSmall} transition-colors duration-300 ${COLORS.gray400} group-hover:text-coral group-focus-visible:text-coral`}
              >
                {tr(TEXT.open)}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

// Three dots that fill up with the level; the story card gets a ✦ instead.
// They turn coral when the card is hovered.
const Meter: React.FC<{ filled: number }> = ({ filled }) => {
  if (filled === 0) {
    return (
      <span
        aria-hidden="true"
        className="text-lg leading-none transition-colors duration-300 text-gray-300 dark:text-dark-muted group-hover:text-coral"
      >
        ✦
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="flex gap-1.5">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
            i <= filled
              ? 'bg-gray-300 dark:bg-dark-muted group-hover:bg-coral'
              : 'bg-gray-100 dark:bg-dark-border'
          }`}
        />
      ))}
    </span>
  );
};

export default TroubleMaker;
