import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Language } from '../App';

interface WritingLabProps {
  language: Language;
}

// Writing Lab is two self-contained pages in public/writing-lab-app/ (the plan, and the
// AWL word list it links to). Like the Math drill, it lives in an iframe so its own
// styles cannot leak into the site, and the frame is sized to its content.
// Links between the two pages navigate inside the frame, so onLoad fires again:
// re-attach the observer and bring the top of the new page into view.
// Both pages are bilingual. The first language goes in the URL; later changes are
// sent as a message so the page switches without reloading (a running timer survives).
// Pages opened later inside the frame read the site's saved "language" from localStorage.
const WRITING_LAB_PATH = '/writing-lab-app/index.html';

const WritingLab: React.FC<WritingLabProps> = ({ language }) => {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const observerRef = useRef<ResizeObserver | null>(null);
  const loadsRef = useRef(0);
  const [src] = useState(() => `${WRITING_LAB_PATH}?lang=${language}`);

  const handleLoad = useCallback(() => {
    const frame = frameRef.current;
    const body = frame?.contentDocument?.body;
    if (!frame || !body) return;

    const fit = () => {
      frame.style.height = `${String(Math.ceil(body.getBoundingClientRect().height))}px`;
    };
    observerRef.current?.disconnect();
    observerRef.current = new ResizeObserver(fit);
    observerRef.current.observe(body);
    fit();

    loadsRef.current += 1;
    if (loadsRef.current > 1) frame.scrollIntoView({ block: 'start' });
  }, []);

  useEffect(() => {
    frameRef.current?.contentWindow?.postMessage(
      { type: 'writing-lab:lang', lang: language },
      window.location.origin
    );
  }, [language]);

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      src={src}
      aria-label={language === 'en' ? 'Writing Lab' : '写作练习'}
      onLoad={handleLoad}
      className="block w-full border-0"
      style={{ height: '80vh' }}
    />
  );
};

export default WritingLab;
