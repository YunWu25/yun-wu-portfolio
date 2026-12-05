import React from 'react';
import { Link } from 'react-router-dom';

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

// Pages of this site the assistant may link to (it is told to write them like
// [Math Reaction](/math)). Only these become links, so a reply can never link elsewhere.
const SITE_PAGES = new Set([
  '/',
  '/about',
  '/project-flow',
  '/photography',
  '/design',
  '/video',
  '/time',
  '/math',
  '/writing-lab',
  '/eye-care',
  '/game',
  '/trouble-maker',
]);
// Standalone pages (not React routes): opened with a normal link.
const SITE_FILES = new Set(['/trouble-maker-app/index.html']);

const linkClass = 'text-coral font-medium underline underline-offset-2 hover:opacity-80';

// Parse the reply: markdown images ![alt](url) and links to this site's pages [text](/path).
// Everything else stays plain text.
function renderContent(content: string): React.ReactNode[] {
  const elements: React.ReactNode[] = [];
  const pattern = /!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(content)) !== null) {
    const [whole, imgAlt, imgUrl, linkText, linkPath] = match;
    if (match.index > lastIndex) {
      elements.push(<span key={key++}>{content.slice(lastIndex, match.index)}</span>);
    }

    if (imgUrl !== undefined) {
      // An image, wrapped in a link to open it full size
      elements.push(
        <a
          key={key++}
          href={imgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block cursor-pointer"
        >
          <img
            src={imgUrl}
            alt={imgAlt ?? ''}
            className="max-w-full h-auto rounded-lg my-2 shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200"
            loading="lazy"
            onError={(e) => {
              // Hide broken images
              const parent = (e.target as HTMLImageElement).parentElement;
              if (parent) parent.style.display = 'none';
            }}
          />
        </a>
      );
    } else {
      const raw = linkPath ?? '/';
      const path = raw.length > 1 ? raw.replace(/\/$/, '') : raw;
      const text = linkText ?? whole;
      if (SITE_PAGES.has(path)) {
        // Opens the page inside the site; the chat stays open
        elements.push(
          <Link key={key++} to={path} className={linkClass}>
            {text}
          </Link>
        );
      } else if (SITE_FILES.has(path)) {
        elements.push(
          <a key={key++} href={path} className={linkClass}>
            {text}
          </a>
        );
      } else {
        // Not one of our pages: show the words only
        elements.push(<span key={key++}>{linkText ?? whole}</span>);
      }
    }

    lastIndex = match.index + whole.length;
  }

  if (lastIndex < content.length) {
    elements.push(<span key={key++}>{content.slice(lastIndex)}</span>);
  }

  return elements.length > 0 ? elements : [content];
}

const ChatMessage: React.FC<ChatMessageProps> = ({ role, content, isStreaming }) => {
  const isUser = role === 'user';

  return (
    <div className={`px-4 py-3 ${isUser ? '' : 'bg-gray-50 dark:bg-dark-bg'}`}>
      <div className="font-sans text-[14px] text-gray-800 dark:text-dark-text leading-relaxed whitespace-pre-wrap">
        {renderContent(content)}
        {isStreaming && !content && (
          <span className="inline-block w-1.5 h-4 bg-gray-400 dark:bg-dark-muted animate-pulse rounded-sm" />
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
