import React, { useState } from 'react';
import { Language } from '../App';
import { COLORS } from '../styles';

interface TroubleMakerProps {
  language: Language;
}

// Trouble Maker: four "trouble" levels as cards, in the same card style as Writing Lab.
// Details aren't decided yet, so each card has only a name and one line.
// Hovering a card highlights it; clicking picks it (remembered in this browser).

type Level = 'small' | 'medium' | 'big' | 'story';

const LEVELS: {
  key: Level;
  meter: number; // filled dots, 0 = story card (no scale)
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
  heading: { en: 'Trouble Maker: the cure for boredom.', zh: '麻烦公司：专治无聊。' },
  slogan: { en: 'Life boring? Get into Trouble.', zh: '生活太无聊？来找点麻烦！' },
  soon: { en: 'Details coming soon', zh: '详情即将公布' },
  picked: { en: 'Your pick', zh: '已选' },
};

const STORAGE_KEY = 'troublemaker.level';

const readSaved = (): Level | null => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return LEVELS.some((l) => l.key === v) ? (v as Level) : null;
  } catch {
    return null;
  }
};

const TroubleMaker: React.FC<TroubleMakerProps> = ({ language }) => {
  const tr = (text: Record<Language, string>) => (language === 'en' ? text.en : text.zh);
  const [picked, setPicked] = useState<Level | null>(readSaved);

  const pick = (key: Level) => {
    setPicked(key);
    try {
      localStorage.setItem(STORAGE_KEY, key);
    } catch {
      /* private mode: the pick just isn't remembered */
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-8">
      <div className="mb-12 text-center">
        <h1 className={`font-sans text-[30px] font-light leading-snug ${COLORS.gray900} mb-3`}>
          {tr(TEXT.heading)}
        </h1>
        <p className={`font-sans text-lg font-light ${COLORS.gray600}`}>{tr(TEXT.slogan)}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {LEVELS.map((level) => {
          const isPicked = picked === level.key;
          return (
            <button
              key={level.key}
              type="button"
              aria-pressed={isPicked}
              onClick={() => {
                pick(level.key);
              }}
              className={`group text-left rounded-xl overflow-hidden bg-white dark:bg-dark-surface transition-all duration-300 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-coral focus-visible:ring-offset-2 ${
                isPicked
                  ? 'border-2 border-coral shadow-lg'
                  : 'border-2 border-gray-100 dark:border-dark-border hover:border-coral hover:shadow-lg hover:-translate-y-0.5'
              }`}
            >
              <div className={`px-7 pt-6 pb-5 ${isPicked ? 'bg-coral/5' : ''}`}>
                <div className="flex items-center justify-between gap-4">
                  <p
                    className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                      isPicked ? 'text-coral' : `${COLORS.gray400} group-hover:text-coral`
                    }`}
                  >
                    {tr(level.tag)}
                    {isPicked && ` · ${tr(TEXT.picked)}`}
                  </p>
                  <Meter filled={level.meter} active={isPicked} />
                </div>
                <p
                  className={`mt-1 font-sans text-[30px] font-light leading-snug ${COLORS.gray900}`}
                >
                  {tr(level.name)}
                </p>
                <p className={`mt-1 text-base font-light ${COLORS.gray500}`}>{tr(level.line)}</p>
              </div>
              <div className="px-7 py-4 border-t border-gray-100 dark:border-dark-border">
                <p className={`text-sm tracking-widest uppercase ${COLORS.gray400}`}>
                  {tr(TEXT.soon)}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// Three dots that fill up with the level; the story card gets a ✦ instead.
const Meter: React.FC<{ filled: number; active: boolean }> = ({ filled, active }) => {
  if (filled === 0) {
    return (
      <span
        aria-hidden="true"
        className={`text-lg leading-none transition-colors duration-300 ${
          active ? 'text-coral' : 'text-gray-300 dark:text-dark-muted group-hover:text-coral'
        }`}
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
              ? active
                ? 'bg-coral'
                : 'bg-gray-300 dark:bg-dark-muted group-hover:bg-coral'
              : 'bg-gray-100 dark:bg-dark-border'
          }`}
        />
      ))}
    </span>
  );
};

export default TroubleMaker;
