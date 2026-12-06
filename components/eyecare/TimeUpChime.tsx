import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../../App';
import { isChimeOn, playChime, restChime, saveChimeOn, wakeChime } from '../../utils/chime';

/* The same time-up chime as Writing Lab: rings once when the countdown reaches 0:00. */
export function useTimeUpChime(timeRemaining: number) {
  const [toneOn, setToneOn] = useState(isChimeOn);
  const prev = useRef(timeRemaining);

  useEffect(() => {
    if (prev.current > 0 && timeRemaining === 0 && toneOn) playChime();
    prev.current = timeRemaining;
  }, [timeRemaining, toneOn]);

  // Leaving the exercise: stop the sound and stop listening for taps.
  useEffect(() => restChime, []);

  const toggleTone = () => {
    const on = !toneOn;
    setToneOn(on);
    saveChimeOn(on);
    if (on) {
      wakeChime();
      playChime(); // a sample, so you know what it sounds like
    }
  };

  return { toneOn, toggleTone };
}

const LABELS = {
  en: { on: 'A soft chime plays when time is up (tap to turn off)', off: 'Chime off (tap to turn on)' },
  zh: { on: '时间到会轻响一声（点一下关掉）', off: '提示音已关（点一下打开）' },
};

export const ChimeToggle: React.FC<{ language: Language; toneOn: boolean; onToggle: () => void }> = ({
  language,
  toneOn,
  onToggle,
}) => {
  const label = language === 'zh' ? (toneOn ? LABELS.zh.on : LABELS.zh.off) : toneOn ? LABELS.en.on : LABELS.en.off;
  return (
    <button
      type="button"
      onClick={onToggle}
      title={label}
      aria-label={label}
      aria-pressed={toneOn}
      className="ml-2 align-middle text-sm opacity-70 hover:opacity-100 transition-opacity"
    >
      {toneOn ? '🔊' : '🔇'}
    </button>
  );
};
