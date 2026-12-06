import { lookup } from '../utils/lookup';
import React, { useEffect, useState } from 'react';
import { Language } from '../App';
import { COLORS, TYPOGRAPHY } from '../styles';
import { loadChime, wakeChime } from '../utils/chime';
import FixationTraining from './eyecare/FixationTraining';
import SaccadesTraining from './eyecare/SaccadesTraining';
import PursuitsTraining from './eyecare/PursuitsTraining';

type TrainingModule = 'fixation' | 'saccades' | 'pursuits' | null;
type ModuleName = Exclude<TrainingModule, null>;

interface EyeCareProps {
  language: Language;
}

const content = {
  en: {
    subtitle: 'Interactive exercises to strengthen your eye muscles',
    fixation: {
      name: 'Fixation',
      description: 'Train focus and concentration by locking your gaze on targets that flash and change position.',
    },
    saccades: {
      name: 'Saccades',
      description: 'Improve rapid eye movements by quickly tracking targets that appear at different positions.',
    },
    pursuits: {
      name: 'Pursuits',
      description: 'Enhance smooth eye movements by following a ball along circular and wave patterns.',
    },
    startTraining: 'Start Training',
    selectModule: 'Select a training module to begin',
  },
  zh: {
    subtitle: '互动练习，强化眼部肌肉',
    fixation: {
      name: '定神聚焦',
      description: '通过锁定闪烁和变换位置的目标，训练眼神的专注度和爆发力。',
    },
    saccades: {
      name: '快速跳跃',
      description: '快速追踪随机出现的目标，训练眼神的灵敏度。',
    },
    pursuits: {
      name: '圆滑追踪',
      description: '跟随沿圆形、波浪形轨迹移动的小球，纠正眼神呆滞。',
    },
    startTraining: '开始训练',
    selectModule: '选择训练模块开始',
  },
};

const EyeCare: React.FC<EyeCareProps> = ({ language }) => {
  const [activeModule, setActiveModule] = useState<TrainingModule>(null);
  const [selectedModule, setSelectedModule] = useState<TrainingModule>(null);
  const t = lookup(content, language);

  // Get the time-up chime ready (shared with Writing Lab) before Start is clicked.
  useEffect(() => { loadChime(); }, []);

  // If a training module is active, show it fullscreen
  if (activeModule === 'fixation') {
    return <FixationTraining language={language} onExit={() => { setActiveModule(null); }} />;
  }
  if (activeModule === 'saccades') {
    return <SaccadesTraining language={language} onExit={() => { setActiveModule(null); }} />;
  }
  if (activeModule === 'pursuits') {
    return <PursuitsTraining language={language} onExit={() => { setActiveModule(null); }} />;
  }

  const modules: { key: TrainingModule; icon: string }[] = [
    { key: 'fixation', icon: '◎' },
    { key: 'saccades', icon: '⇆' },
    { key: 'pursuits', icon: '◠' },
  ];

  return (
    <div className="w-full pb-8">
      {/* Header: same style, place and full width as the Gallery intro */}
      <div className="mb-12 text-center">
        <p className={`${TYPOGRAPHY.body} ${COLORS.gray500}`}>
          {t.subtitle}
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6">

      {/* Module Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {modules.map(({ key, icon }) => {
          if (!key) return null;
          const moduleContent = lookup<ModuleName, (typeof t)[ModuleName]>(t, key);
          const isSelected = selectedModule === key;

          return (
            <button
              key={key}
              onClick={() => { setSelectedModule(key); }}
              className={`
                group p-6 rounded-xl transition-all duration-300 text-left bg-white dark:bg-dark-surface border-2
                ${isSelected
                  ? 'border-coral bg-coral/5 shadow-lg'
                  : 'border-gray-100 dark:border-dark-border hover:border-coral hover:shadow-lg hover:-translate-y-0.5'
                }
              `}
            >
              <div className={`text-4xl mb-4 transition-colors duration-300 ${isSelected ? 'text-coral' : `${COLORS.gray400} group-hover:text-coral`}`}>
                {icon}
              </div>
              <h3 className={`${TYPOGRAPHY.cardTitle} ${COLORS.gray900} mb-2`}>
                {moduleContent.name}
              </h3>
              <p className={`text-sm ${COLORS.gray600} leading-relaxed`}>
                {moduleContent.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Start Button */}
      <div className="text-center">
        {selectedModule ? (
          <button
            onClick={() => { wakeChime(); setActiveModule(selectedModule); }}
            className={`
              px-8 py-4 rounded-full bg-coral text-white font-medium
              text-lg transition-all duration-300
              hover:bg-coral/90 hover:shadow-lg
              active:scale-95
            `}
          >
            {t.startTraining}
          </button>
        ) : (
          <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray500}`}>
            {t.selectModule}
          </p>
        )}
      </div>
      </div>
    </div>
  );
};

export default EyeCare;
