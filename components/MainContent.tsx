import React, { useState, Suspense, lazy } from 'react';
import { Mail, Menu, X, ChevronDown } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa';
import { ViewState, NavItem } from '../types';
import { WaveDecoration } from './WaveDecoration';
import Home from './Home';
import { COLORS, TYPOGRAPHY, BORDERS, SHADOWS } from '../styles';

// Lazy load heavy components for faster initial page load
const ProjectFlow = lazy(() => import('./ProjectFlow'));
const Photography = lazy(() => import('./Photography'));
const Design = lazy(() => import('./Design'));
const Video = lazy(() => import('./Video'));
const About = lazy(() => import('./About'));
const Time = lazy(() => import('./Time'));
const EyeCare = lazy(() => import('./EyeCare'));
const Game = lazy(() => import('./Game'));
const MathDrill = lazy(() => import('./MathDrill'));
const WritingLab = lazy(() => import('./WritingLab'));
const TroubleMaker = lazy(() => import('./TroubleMaker'));
// Loading skeleton component
const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center min-h-[200px]">
    <div className="w-8 h-8 border-2 border-coral border-t-transparent rounded-full animate-spin" />
  </div>
);
import { Language } from '../App';

// Custom outline LinkedIn icon to match Mail icon style
const LinkedInOutline: React.FC<{ size?: number; strokeWidth?: number; className?: string }> = ({
  size = 24,
  strokeWidth = 1.5,
  className = '',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface MainContentProps {
  activeView: ViewState;
  onNavigate: (view: ViewState) => void;
  language: Language;
  setLanguage: (language: Language) => void;
}

const MainContent: React.FC<MainContentProps> = ({
  activeView,
  onNavigate,
  language,
  setLanguage,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [homeExpanded, setHomeExpanded] = useState(
    activeView === ViewState.PHOTOGRAPHY ||
      activeView === ViewState.DESIGN ||
      activeView === ViewState.EYE_CARE ||
      activeView === ViewState.GAME ||
      activeView === ViewState.WRITING_LAB ||
      activeView === ViewState.TROUBLE_MAKER ||
      activeView === ViewState.MATH ||
      activeView === ViewState.VIDEO ||
      activeView === ViewState.TIME
  );

  const navItems: NavItem[] = [
    { label: language === 'en' ? 'Home' : '主页', view: ViewState.HOME },
    { label: language === 'en' ? 'About' : '关于', view: ViewState.ABOUT },
    { label: language === 'en' ? 'Project Flow' : '项目流程', view: ViewState.PROJECT_FLOW },
  ];

  const homeSubItems = [
    { label: language === 'en' ? 'Time' : '时光', view: ViewState.TIME },
    { label: language === 'en' ? 'Design' : '设计', view: ViewState.DESIGN },
    { label: language === 'en' ? 'Video' : '影片', view: ViewState.VIDEO },
    { label: language === 'en' ? 'Gallery' : '画廊', view: ViewState.PHOTOGRAPHY },
    { label: language === 'en' ? 'Math' : '数学', view: ViewState.MATH },
    { label: language === 'en' ? 'Eye Care' : '护眼训练', view: ViewState.EYE_CARE },
    { label: language === 'en' ? 'Writing Lab' : '写作练习', view: ViewState.WRITING_LAB },
    { label: language === 'en' ? "Let's Game" : '游戏时间', view: ViewState.GAME },
    { label: language === 'en' ? 'Trouble Maker' : '麻烦公司', view: ViewState.TROUBLE_MAKER },
  ];

  const renderBodyContent = () => {
    switch (activeView) {
      case ViewState.PROJECT_FLOW:
        return (
          <Suspense fallback={<PageLoader />}>
            <ProjectFlow language={language} />
          </Suspense>
        );
      case ViewState.ABOUT:
        return (
          <Suspense fallback={<PageLoader />}>
            <About language={language} />
          </Suspense>
        );
      case ViewState.PHOTOGRAPHY:
        return (
          <Suspense fallback={<PageLoader />}>
            <Photography language={language} />
          </Suspense>
        );
      case ViewState.DESIGN:
        return (
          <Suspense fallback={<PageLoader />}>
            <Design language={language} />
          </Suspense>
        );
      case ViewState.VIDEO:
        return (
          <Suspense fallback={<PageLoader />}>
            <Video language={language} />
          </Suspense>
        );
      case ViewState.EYE_CARE:
        return (
          <Suspense fallback={<PageLoader />}>
            <EyeCare language={language} />
          </Suspense>
        );
      case ViewState.GAME:
        return (
          <Suspense fallback={<PageLoader />}>
            <Game language={language} />
          </Suspense>
        );
      case ViewState.MATH:
        return (
          <Suspense fallback={<PageLoader />}>
            <MathDrill language={language} />
          </Suspense>
        );
      case ViewState.WRITING_LAB:
        return (
          <Suspense fallback={<PageLoader />}>
            <WritingLab language={language} />
          </Suspense>
        );
      case ViewState.TROUBLE_MAKER:
        return (
          <Suspense fallback={<PageLoader />}>
            <TroubleMaker language={language} />
          </Suspense>
        );
      case ViewState.TIME:
        return (
          <Suspense fallback={<PageLoader />}>
            <Time language={language} />
          </Suspense>
        );
      case ViewState.HOME:
      default:
        return <Home onNavigate={onNavigate} language={language} />;
    }
  };

  const getCenterTitle = () => {
    switch (activeView) {
      case ViewState.ABOUT:
        return language === 'en' ? 'About' : '关于';
      case ViewState.PROJECT_FLOW:
        return language === 'en' ? 'Progress' : '进度';
      case ViewState.PHOTOGRAPHY:
        return language === 'en' ? 'Gallery' : '画廊';
      case ViewState.VIDEO:
        return language === 'en' ? 'Video' : '影片';
      case ViewState.HOME:
        return language === 'en' ? 'Yun Wu' : '伍芸';
      case ViewState.DESIGN:
        return language === 'en' ? 'Design' : '设计';
      case ViewState.TIME:
        return language === 'en' ? 'Time' : '时光';
      case ViewState.MATH:
        return language === 'en' ? 'Math Reaction' : '数学反应';
      case ViewState.WRITING_LAB:
        return language === 'en' ? 'Writing Lab' : '写作练习';
      case ViewState.TROUBLE_MAKER:
        return language === 'en' ? 'Trouble Maker' : '麻烦公司';
      case ViewState.EYE_CARE:
        return language === 'en' ? 'Eye Care' : '护眼训练';
      case ViewState.GAME:
        return language === 'en' ? "Let's Game" : '游戏时间';
      default:
        return language === 'en' ? 'Yun Wu' : '伍芸';
    }
  };

  // The centre title sits between the ☰ button and the language switch on phones (~200px),
  // and in the middle third of the header from md up. Long titles ("Writing Lab", "护眼训练")
  // get a smaller size below lg so they don't run under those. Width estimate in em:
  // a CJK character is ~1em, a Latin letter in Playfair ~0.47em.
  const centerTitle = getCenterTitle();
  const titleEm = Array.from(centerTitle).reduce(
    (w, ch) => w + (/[\u3000-\u9fff]/.test(ch) ? 1 : 0.47),
    0
  );
  // Very long titles ("Trouble Maker", ~6em) step down once more; under 380px wide
  // (small Android phones) both long sizes shrink a little to clear the 中文 button.
  const centerTitleSize =
    titleEm > 5.6
      ? 'text-[26px] min-[380px]:text-[30px] md:text-4xl lg:text-7xl xl:text-8xl'
      : titleEm > 3.4
        ? 'text-[34px] min-[380px]:text-[40px] md:text-5xl lg:text-8xl'
        : 'text-[50px] min-[380px]:text-6xl md:text-8xl';

  return (
    <div id="container-card" className="w-screen h-screen bg-white dark:bg-dark-bg">
      {/* MAIN CONTAINER */}
      <div
        id="main-card"
        className="bg-white dark:bg-dark-bg w-screen h-screen flex flex-col overflow-hidden relative overflow-y-auto custom-scrollbar"
      >
        {/* === LANGUAGE SWITCHER === */}
        <div className="absolute md:top-4 top-8 md:right-4 right-8 z-20">
          {/* Mobile: Single toggle button */}
          <button
            onClick={() => {
              setLanguage(language === 'en' ? 'zh' : 'en');
            }}
            className={`md:hidden bg-white dark:bg-dark-surface px-3 py-1.5 ${BORDERS.radius.sm} border ${COLORS.borderGray200} ${SHADOWS.sm} text-sm font-medium ${COLORS.coral} hover:bg-coral hover:text-white transition-colors`}
          >
            {language === 'en' ? '中文' : 'EN'}
          </button>

          {/* Desktop: Full switcher */}
          <div
            className={`hidden md:flex bg-white dark:bg-dark-surface px-3 py-1.5 ${BORDERS.radius.sm} border ${COLORS.borderGray200} ${SHADOWS.sm} items-center gap-2`}
          >
            <button
              onClick={() => {
                setLanguage('en');
              }}
              className={`px-2 py-1 rounded transition-colors text-sm ${
                language === 'en' ? 'bg-coral text-white' : `${COLORS.gray500} hover:text-coral`
              }`}
            >
              EN
            </button>
            <span className={COLORS.gray300}>|</span>
            <button
              onClick={() => {
                setLanguage('zh');
              }}
              className={`px-2 py-1 rounded transition-colors text-sm ${
                language === 'zh' ? 'bg-coral text-white' : `${COLORS.gray500} hover:text-coral`
              }`}
            >
              中文
            </button>
          </div>
        </div>

        {/* === HEADER SECTION === */}
        <div
          id="main-card-header"
          className="grid grid-cols-1 md:grid-cols-3 p-8 md:p-16 pb-4 md:pb-8 items-start"
        >
          {/* Left Column: Navigation */}
          <nav
            id="main-card-nav"
            className="hidden md:flex flex-col space-y-6 items-start h-full justify-center"
          >
            {navItems.map((item) => (
              <div key={item.label} className="w-full">
                <button
                  onClick={() => {
                    if (item.view === ViewState.HOME) {
                      setHomeExpanded(!homeExpanded);
                    }
                    onNavigate(item.view);
                  }}
                  className="flex items-center group w-fit text-left focus:outline-none"
                >
                  <span
                    className={`w-3 h-3 rounded-sm bg-coral mr-4 transition-all duration-300 ${
                      activeView === item.view ||
                      (item.view === ViewState.HOME &&
                        (activeView === ViewState.PHOTOGRAPHY ||
                          activeView === ViewState.DESIGN ||
                          activeView === ViewState.VIDEO ||
                          activeView === ViewState.TIME ||
                          activeView === ViewState.GAME ||
                          activeView === ViewState.WRITING_LAB ||
                          activeView === ViewState.TROUBLE_MAKER ||
                          activeView === ViewState.MATH ||
                          activeView === ViewState.EYE_CARE))
                        ? 'opacity-100 scale-100'
                        : 'opacity-0 group-hover:opacity-40 scale-0 group-hover:scale-75'
                    }`}
                  />
                  <span
                    data-wobble-target
                    className={`inline-block ${TYPOGRAPHY.navItem} transition-colors duration-300 ${
                      activeView === item.view ||
                      (item.view === ViewState.HOME &&
                        (activeView === ViewState.PHOTOGRAPHY ||
                          activeView === ViewState.DESIGN ||
                          activeView === ViewState.VIDEO ||
                          activeView === ViewState.TIME ||
                          activeView === ViewState.GAME ||
                          activeView === ViewState.WRITING_LAB ||
                          activeView === ViewState.TROUBLE_MAKER ||
                          activeView === ViewState.MATH ||
                          activeView === ViewState.EYE_CARE))
                        ? `${COLORS.gray900} font-medium`
                        : `${COLORS.gray500} group-hover:text-coral`
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.view === ViewState.HOME && (
                    <ChevronDown
                      size={20}
                      className={`ml-2 transition-transform duration-300 ${
                        homeExpanded ? 'rotate-180' : ''
                      } ${
                        activeView === ViewState.HOME ||
                        activeView === ViewState.PHOTOGRAPHY ||
                        activeView === ViewState.DESIGN ||
                        activeView === ViewState.VIDEO ||
                        activeView === ViewState.TIME ||
                        activeView === ViewState.EYE_CARE
                          ? COLORS.gray900
                          : `${COLORS.gray500} group-hover:text-coral`
                      }`}
                    />
                  )}
                </button>

                {item.view === ViewState.HOME && (
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      homeExpanded ? 'max-h-[48rem] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="ml-7 mt-4 space-y-4">
                      {homeSubItems.map((subItem) => (
                        <button
                          key={subItem.label}
                          onClick={() => {
                            onNavigate(subItem.view);
                          }}
                          className="flex items-center group w-fit text-left focus:outline-none"
                        >
                          <span
                            className={`w-2 h-2 rounded-sm bg-coral mr-3 transition-all duration-300 ${
                              activeView === subItem.view
                                ? 'opacity-100 scale-100'
                                : 'opacity-0 group-hover:opacity-40 scale-0 group-hover:scale-75'
                            }`}
                          />
                          <span
                            data-wobble-target
                            className={`inline-block ${TYPOGRAPHY.navSubItem} transition-colors duration-300 ${
                              activeView === subItem.view
                                ? `${COLORS.gray900} font-medium`
                                : `${COLORS.gray500} group-hover:text-coral`
                            }`}
                          >
                            {subItem.label}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Center Column: Title */}
          <div className="flex flex-col items-center justify-center h-full">
            <button
              onClick={() => {
                onNavigate(ViewState.HOME);
              }}
              className="text-center group"
            >
              <h1
                data-wobble-target
                className={`font-serif ${centerTitleSize} ${COLORS.coral} tracking-tight leading-none group-hover:opacity-90 transition-opacity whitespace-nowrap`}
              >
                {centerTitle}
              </h1>
              <div className="w-32 md:w-64 mt-4 mx-auto opacity-90">
                <span data-wobble-target className="inline-block">
                  <WaveDecoration />
                </span>
              </div>
            </button>
          </div>

          {/* Right Column: Social Icons */}
          <div className="hidden md:flex flex-col space-y-6 items-end h-full justify-center">
            <a
              data-wobble-target
              href="mailto:Yunwustudio@gmail.com"
              className={`inline-block ${COLORS.coral} hover:scale-110 transition-transform p-1`}
            >
              <Mail size={32} strokeWidth={1.5} />
            </a>
            <a
              data-wobble-target
              href="https://instagram.com/yun___wu"
              target="_blank"
              rel="noreferrer"
              className={`inline-block ${COLORS.coral} hover:scale-110 transition-transform p-1`}
            >
              <FaInstagram size={30} />
            </a>
            <a
              data-wobble-target
              href="https://linkedin.com/in/yun-w-0532b5190"
              target="_blank"
              rel="noreferrer"
              className={`inline-block ${COLORS.coral} hover:scale-110 transition-transform p-1`}
            >
              <LinkedInOutline size={30} strokeWidth={1.5} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden absolute top-8 left-8">
            <button
              onClick={() => {
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              aria-label={language === 'en' ? 'Menu' : '菜单'}
              aria-expanded={isMobileMenuOpen}
              className={COLORS.gray800}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* === MOBILE NAV OVERLAY === */}
        {isMobileMenuOpen && (
          <div className="absolute inset-0 bg-white dark:bg-dark-bg z-50 overflow-y-auto md:hidden">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
              }}
              aria-label={language === 'en' ? 'Close menu' : '关闭菜单'}
              className="absolute top-8 right-8"
            >
              <X size={32} />
            </button>
            {/* Same pages as the desktop menu: the Home sub-pages sit under Home, smaller.
                Centred when it fits; scrolls on short screens. */}
            <div className="min-h-full flex flex-col items-center justify-center gap-8 py-24">
              {navItems.map((item) => (
                <div key={item.label} className="flex flex-col items-center gap-4">
                  <button
                    onClick={() => {
                      onNavigate(item.view);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`font-serif text-4xl ${activeView === item.view ? COLORS.coral : COLORS.gray600}`}
                  >
                    {item.label}
                  </button>
                  {item.view === ViewState.HOME &&
                    homeSubItems.map((subItem) => (
                      <button
                        key={subItem.label}
                        onClick={() => {
                          onNavigate(subItem.view);
                          setIsMobileMenuOpen(false);
                        }}
                        className={`font-sans text-xl font-light ${
                          activeView === subItem.view ? COLORS.coral : COLORS.gray500
                        }`}
                      >
                        {subItem.label}
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* === MAIN CONTENT BODY === */}
        <div id="main-content-body" className="w-full">
          {/* Centralized content wrapper: keep page widths consistent here */}
          <div
            id="content-container"
            className={`w-full max-w-6xl mx-auto px-6 md:px-16 py-8 border ${COLORS.borderGray200} ${BORDERS.radius.md}`}
          >
            <div className="animate-slide-up">{renderBodyContent()}</div>
          </div>

          {/* === FOOTER (Outside content container to align with header) === */}
          <footer
            id="main-card-footer"
            className={`px-8 md:px-16 md:py-12 mb-24 flex flex-col md:flex-row justify-between items-center ${COLORS.gray300} font-light mt-16`}
          >
            <div
              data-wobble-target
              className={`${TYPOGRAPHY.body} text-lg tracking-wide ${COLORS.gray300}`}
            >
              {/* This year, never earlier than 2027: updates itself every January */}
              {Math.max(2027, new Date().getFullYear())} Yun Wu
            </div>
            {/* Mobile: Icon + text pairs, Desktop: Text only with separators */}
            <div className="flex gap-8 mt-4 md:mt-0">
              {/* Email */}
              <a
                data-wobble-target
                href="mailto:Yunwustudio@gmail.com"
                className="flex flex-col items-center gap-2 group"
              >
                <Mail
                  size={24}
                  strokeWidth={1.5}
                  className={`${COLORS.coral} md:hidden group-hover:scale-110 transition-transform`}
                />
                <span
                  className={`hover:text-coral hover:underline transition-colors ${TYPOGRAPHY.body}`}
                >
                  EMAIL
                </span>
              </a>
              <span className={`hidden md:inline ${COLORS.gray200} self-center`}>|</span>
              {/* Instagram */}
              <a
                data-wobble-target
                href="https://instagram.com/yun___wu"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 group"
              >
                <FaInstagram
                  size={22}
                  className={`${COLORS.coral} md:hidden group-hover:scale-110 transition-transform`}
                />
                <span
                  className={`hover:text-coral hover:underline transition-colors ${TYPOGRAPHY.body}`}
                >
                  INSTAGRAM
                </span>
              </a>
              <span className={`hidden md:inline ${COLORS.gray200} self-center`}>|</span>
              {/* LinkedIn */}
              <a
                data-wobble-target
                href="https://linkedin.com/in/yun-w-0532b5190"
                target="_blank"
                rel="noreferrer"
                className="flex flex-col items-center gap-2 group"
              >
                <LinkedInOutline
                  size={22}
                  strokeWidth={1.5}
                  className={`${COLORS.coral} md:hidden group-hover:scale-110 transition-transform`}
                />
                <span
                  className={`hover:text-coral hover:underline transition-colors ${TYPOGRAPHY.body}`}
                >
                  LINKEDIN
                </span>
              </a>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default MainContent;
