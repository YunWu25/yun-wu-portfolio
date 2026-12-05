import { lookup } from '../utils/lookup';
import React from 'react';
import { Link } from 'react-router-dom';
import { TYPOGRAPHY, COLORS, BORDERS } from '../styles';
import { MARQUEE } from '../constants';
import { Language } from '../App';

interface AboutProps {
  language: Language;
}

interface BrandLogo {
  name: string;
  src: string;
}

const brandLogos: BrandLogo[] = [
  { name: 'BELLE', src: 'images/brand-logo/BELLE.svg' },
  { name: 'Chinese Radio Seattle', src: 'images/brand-logo/chinese-radio-seattle.svg' },
  { name: 'Joy Moving', src: 'images/brand-logo/JOY-MOVING.svg' },
  { name: 'Luna', src: 'images/brand-logo/Luna.svg' },
  { name: 'MICA', src: 'images/brand-logo/MICA.svg' },
  { name: 'Murasec', src: 'images/brand-logo/Murasec.svg' },
  { name: 'Ride the Wind Workshop', src: 'images/brand-logo/Ride-the-Wind-Workshop.svg' },
  { name: 'Smile', src: 'images/brand-logo/smile.svg' },
  { name: 'US China Press', src: 'images/brand-logo/uschinapress.svg' },
  { name: 'Asian Photography Association', src: 'images/brand-logo/Asian Photography Association.svg' },

];

const About: React.FC<AboutProps> = ({ language }) => {
  const content = {
    en: {
      intro:
        '"I focus on visual storytelling through photography and interactive design. Based in Seattle, I explore the intersection of nature, technology, and human emotion."',
      bio1: "My past experience communicating with clients has made me skilled at understanding their needs and helping them find the solutions they're looking for. Using that insight as a foundation is one of the ways I want to dedicate myself to my craft. The experience I've gained from working as a consultant has strengthened my ability to approach and solve problems, and I know this journey will continue to be both rewarding and exciting.",
      quote: '"Design is not just what it looks like and feels like. Design is how it works."',
      quoteAuthor: '— Steve Jobs.',
      bio2: (
        <>
          I enjoy watching films and documentaries. My favorite thing is watching TV series at home (of course, too much screen time means you should{' '}
          <Link to="/eye-care" className="text-coral hover:underline font-bold italic">take a break for eye care</Link>
          ). I also love shows like Animal World. I&apos;m passionate about documenting my life and the lives of my friends—for the past few years, I&apos;ve been carefully selecting and sharing photos on a near-weekly basis that capture this stage of my journey. I also run an eBay store,{' '}
          <a
            href="https://www.ebay.com/usr/solarheart-studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-coral hover:underline font-bold italic"
          >
            Solarheart Studio
          </a>
          .
        </>
      ),
      services: 'Services',
      video: 'Video',
      servicesDesc: 'Let me help build out a unique, story-led photo campaign for your brand.',
      photography: 'Photography',
      photographyDesc:
        'Social Media Activation and Brand Representation: With an engaged and ever-growing audience of more than 100,000 followers, I help brands target new audiences through strategic social channel partnerships.',
      brandAmbassador: 'Design',
      brandAmbassadorDesc:
        'Always looking for new brands that align with my values to work on long-term partnerships, so get in touch!',
      web: 'Interactive Web Projects',
      webDesc:
        'Websites and small interactive tools, designed and built from idea to launch: learning tools, games and practice apps like the Math, Writing Lab and Trouble Maker pages on this site.',
      consulting: 'Consulting',
      consultingDesc:
        'Creative, design and business consulting: shaping a brand story and creative direction, reviewing a website or app for a smoother experience, and setting up the online side of a small business, from web stores to social media and content plans. My years as a consultant taught me to listen first, find the real problem, and turn it into a clear plan.',
    },
    zh: {
      intro:
        '"我专注于通过摄影和互动设计来进行视觉叙事。在西雅图，我探索自然、技术和人类情感的交集。"',
      bio1: '与客户沟通的经验使我擅长理解他们的需求并帮助他们找到解决方案。以这种洞察力为基础是我致力于自己制作工艺的方式之一。作为顾问的经验增强了我解决问题的能力，我相信这段旅程将继续既有收获又令人兴奋。',
      quote: '"设计不仅仅是外观和感觉。设计是如何工作。"',
      quoteAuthor: '— 史蒂夫·乔布斯',
      bio2: (
        <>
          我喜欢看电影和纪录片，最喜欢的事是宅在家看剧（当然啦，用眼太多也要适当保护眼睛，
          <Link to="/eye-care" className="text-coral hover:underline font-bold italic">护眼一下</Link>
          ）。也喜欢看《动物世界》等节目。我热衷于记录我和朋友们的生活——在过去的几年里，我几乎每周都会精心挑选并分享捕捉这一人生阶段的照片。我还经营一家 eBay 店铺，
          <a
            href="https://www.ebay.com/usr/solarheart-studio"
            target="_blank"
            rel="noopener noreferrer"
            className="text-coral hover:underline font-bold italic"
          >
            Solarheart Studio
          </a>
          。
        </>
      ),
      services: '服务',
      video: '影片',
      servicesDesc: '让我帮助为您的品牌打造独特的、以故事为主导的照片活动。',
      photography: '摄影',
      photographyDesc:
        '社交媒体激活和品牌代言：凭借超过10万名活跃且不断增长的粉丝，我通过战略性社交渠道合作帮助品牌瞄准新受众。',
      brandAmbassador: '设计',
      brandAmbassadorDesc: '我一直在寻找与我的价值观一致的品牌进行长期合作，所以请联系我！',
      web: '互动网页项目',
      webDesc:
        '从想法到上线，设计并制作网站和小型互动工具：学习工具、小游戏和练习应用，比如本网站上的数学、写作练习和麻烦公司页面。',
      consulting: '咨询',
      consultingDesc:
        '创意、设计和商业咨询：打造品牌故事和创意方向，审查网站或 App 让体验更顺畅，帮小企业搭好线上业务，从网店到社交媒体和内容规划。多年的顾问经验让我习惯先倾听、找到真正的问题，再把它变成清晰的计划。',
    },
  };

  const t = lookup(content, language);

  return (
    <div id="about-root" className="w-full">
      <div id="about-header" className="text-center mb-16">
        <p data-wobble-target className={`${TYPOGRAPHY.body} ${COLORS.gray500}`}>
          {t.intro}
        </p>
      </div>

      <div id="about-body">
        <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600} mb-6`}>{t.bio1}</p>
        <blockquote
          data-wobble-target
          className={`border-l-4 ${COLORS.borderCoral} pl-4 italic ${COLORS.gray700} my-8 ${COLORS.bgGray50} py-4 pr-4 rounded-r-lg`}
        >
          {t.quote}{' '}
          <cite className={`text-sm not-italic ${COLORS.gray500} ml-3`}>{t.quoteAuthor}</cite>
        </blockquote>
        {/* Phones get the 1200px photo, bigger screens the 2400px one. width/height reserve
            its space so the text below doesn't jump when it loads. */}
        <img
          data-wobble-target
          src="images/about-page-yun.jpg"
          srcSet="images/about-page-yun-1200.jpg 1200w, images/about-page-yun.jpg 2400w"
          sizes="(max-width: 1200px) 100vw, 1100px"
          width={2400}
          height={1339}
          loading="lazy"
          decoding="async"
          alt="Yun Wu"
          className={`w-full h-auto ${BORDERS.radius.md} my-4`}
        />
        <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600} mb-6`}>{t.bio2}</p>

        {/* Services Section */}
        <div id="services-section" className="mt-16 mb-16">
          <h2 className={`text-3xl md:text-4xl font-serif ${COLORS.coral} mb-8 text-center`}>
            {t.services}
          </h2>
          <div className="space-y-6 max-w-3xl mx-auto">
            <div className="border-b border-gray-200 dark:border-dark-border pb-6">
              <h3 className={`font-sans text-xl md:text-2xl font-medium ${COLORS.gray600} mb-3`}>
                {t.consulting}
              </h3>
              <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600}`}>{t.consultingDesc}</p>
            </div>

            <div className="border-b border-gray-200 dark:border-dark-border pb-6">
              <h3 className={`font-sans text-xl md:text-2xl font-medium ${COLORS.gray600} mb-3`}>
                {t.web}
              </h3>
              <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600}`}>{t.webDesc}</p>
            </div>

            <div className="border-b border-gray-200 dark:border-dark-border pb-6">
              <h3 className={`font-sans text-xl md:text-2xl font-medium ${COLORS.gray600} mb-3`}>
                {t.brandAmbassador}
              </h3>
              <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600}`}>{t.brandAmbassadorDesc}</p>
            </div>

            <div className="border-b border-gray-200 dark:border-dark-border pb-6">
              <h3 className={`font-sans text-xl md:text-2xl font-medium ${COLORS.gray600} mb-3`}>
                {t.video}
              </h3>
              <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600}`}>{t.servicesDesc}</p>
            </div>

            <div className="border-b border-gray-200 dark:border-dark-border pb-6 last:border-b-0">
              <h3 className={`font-sans text-xl md:text-2xl font-medium ${COLORS.gray600} mb-3`}>
                {t.photography}
              </h3>
              <p className={`${TYPOGRAPHY.bodySmall} ${COLORS.gray600}`}>{t.photographyDesc}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 mb-8 relative overflow-hidden py-12">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-linear-to-r from-white via-white/80 to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-linear-to-l from-white via-white/80 to-transparent z-10 pointer-events-none"></div>

          <div
            className="flex whitespace-nowrap"
            style={
              {
                animation: `marquee ${MARQUEE.ANIMATION_DURATION}s linear infinite`,
                '--marquee-distance': `${-100 * MARQUEE.REPETITIONS}%`,
              } as React.CSSProperties
            }
          >
            {(Array(MARQUEE.REPETITIONS).fill(brandLogos) as BrandLogo[][])
              .flat()
              .map((brand, index) => (
                <div
                  data-wobble-target
                  key={index}
                  className="inline-flex items-center justify-center mx-16 opacity-100 min-w-30 shrink-0"
                >
                  <img src={brand.src} alt={brand.name} className="h-24 w-auto object-contain" />
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
