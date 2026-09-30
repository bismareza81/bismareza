'use client';
import React, { useState, useEffect, useRef, type Dispatch, type SetStateAction, type FormEvent, type MouseEvent } from 'react';
import GradientWaves from './GradientWaves';
import MiniPlayer from './MiniPlayer';

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
);
const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);
const ArrowUpRight = ({ className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>
);
const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
);
const CpuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
);
const ZapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>
);
const FileTextIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
);
const ShieldCheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>
);
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
);
const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
);

const ThemeToggle = ({ darkMode, setDarkMode }: { darkMode: boolean; setDarkMode: Dispatch<SetStateAction<boolean>> }) => (
  <button
    onClick={() => setDarkMode(!darkMode)}
    aria-label="Toggle Theme"
    title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    className={`relative inline-flex h-8 w-16 items-center rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-[#18ACC2]/50 shadow-inner ${
      darkMode ? 'bg-zinc-800 border border-zinc-700' : 'bg-zinc-200 border border-zinc-300'
    }`}
  >
    <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none text-[10px] font-mono select-none">
      <span className={`transition-opacity duration-200 ${darkMode ? 'opacity-30 text-zinc-400' : 'opacity-0'}`}>
        <SunIcon />
      </span>
      <span className={`transition-opacity duration-200 ${darkMode ? 'opacity-0' : 'opacity-40 text-zinc-500'}`}>
        <MoonIcon />
      </span>
    </div>
    <span
      className={`flex h-6 w-6 items-center justify-center rounded-full shadow-md transform transition-transform duration-300 ease-in-out z-10 ${
        darkMode ? 'translate-x-8 bg-zinc-950 text-[#18ACC2] border border-zinc-700' : 'translate-x-0 bg-white text-[#18ACC2] border border-zinc-200'
      }`}
    >
      {darkMode ? <MoonIcon /> : <SunIcon />}
    </span>
  </button>
);

const TypewriterText = ({ texts, speed = 80, delay = 2500 }: { texts: string[]; speed?: number; delay?: number }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = texts[currentTextIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedText(prev => prev.substring(0, prev.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
      }, speed);
    }

    if (!isDeleting && displayedText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setCurrentTextIndex(prev => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTextIndex, texts, speed, delay]);

  return (
    <span className="inline-block">
      {displayedText}
      <span className="animate-pulse text-[#18ACC2] font-normal">|</span>
    </span>
  );
};

const TaglineTypewriter = ({ text, speed = 25 }: { text: string; speed?: number }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayedText}</span>;
};

type AnimatedContentProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
};

/** Scroll-triggered reveal inspired by React Bits' Animated Content. */
const AnimatedContent = ({ children, className = '', id, delay = 0 }: AnimatedContentProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, { threshold: 0.12 });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 32px, 0)',
        transition: `opacity 700ms ease ${delay}ms, transform 700ms cubic-bezier(0.2, 0.7, 0.2, 1) ${delay}ms`,
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
};

type ScrollItem = string | { icon: React.ReactNode; name: string; category: string };
const ScrollVelocity = ({ items = [], baseVelocity = 0.32, className = "", darkMode = false }: { items?: ScrollItem[]; baseVelocity?: number; className?: string; darkMode?: boolean }) => {
  const [velocity, setVelocity] = useState(baseVelocity);
  const baseX = useRef(0);
  const lastScrollY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      lastScrollY.current = currentScrollY;
      const scrollBoost = Math.min(Math.max(delta * 0.002, -0.2), 0.2);
      setVelocity(baseVelocity + scrollBoost);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const animate = () => {
      setVelocity(prev => prev + (baseVelocity - prev) * 0.05);
      baseX.current -= velocity * 0.08;
      if (baseX.current <= -50) {
        baseX.current = 0;
      } else if (baseX.current > 0) {
        baseX.current = -50;
      }

      if (containerRef.current) {
        containerRef.current.style.transform = `translateX(${baseX.current}%)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, [baseVelocity, velocity]);

  return (
    <div className="overflow-hidden whitespace-nowrap w-full py-2 select-none">
      <div
        ref={containerRef}
        className={`inline-flex items-center gap-6 will-change-transform ${className}`}
        style={{ width: 'max-content' }}
      >
        {[...Array(4)].map((_, groupIdx) => (
          <div key={groupIdx} className="flex items-center gap-6">
            {items.map((item, itemIdx) => (
              typeof item === 'string' ? (
                <span
                  key={itemIdx}
                  className={`inline-flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-md border transition-all ${
                    darkMode
                      ? 'bg-zinc-900/90 text-zinc-200 border-zinc-800 shadow-sm hover:border-purple-500/50'
                      : 'bg-white text-zinc-800 border-zinc-200 shadow-xs hover:border-purple-600'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0"></span>
                  <span>{item}</span>
                </span>
              ) : (
                <div
                  key={itemIdx}
                  className={`inline-flex items-center gap-3 px-4 py-3 rounded-md border shrink-0 transition-all shadow-xs ${
                    darkMode
                      ? 'bg-zinc-900/90 border-zinc-800 text-zinc-200 hover:border-[#18ACC2]/60'
                      : 'bg-white border-zinc-200 text-zinc-800 hover:border-[#18ACC2]'
                  }`}
                >
                  <div className={darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}>
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold leading-tight">{item.name}</div>
                    <div className="text-[10px] font-mono opacity-60 mt-0.5">{item.category}</div>
                  </div>
                </div>
              )
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const CountUpNumber = ({ end, prefix = '', suffix = '', decimals = 0, duration = 2000 }: { end: number; prefix?: string; suffix?: string; decimals?: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          const animateCount = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(easeOut * end);
            if (progress < 1) {
              requestAnimationFrame(animateCount);
            }
          };
          requestAnimationFrame(animateCount);
        }
      },
      { threshold: 0.3 }
    );

    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [end, duration]);

  const formattedValue = decimals > 0 
    ? count.toFixed(decimals) 
    : String(Math.floor(count));

  return <span ref={nodeRef}>{prefix}{formattedValue}{suffix}</span>;
};

const LanyardCard = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDragging = useRef(false);
  const cardPos = useRef({ x: 0, y: 150, vx: 0, vy: 0 });
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const profileImage = new Image();
    profileImage.src = '/bisma.jpeg';
    let animationFrameId: number;

    const width = canvas.width = 340;
    const height = canvas.height = 460;
    const anchorX = width / 2;

    const updatePhysics = () => {
      if (!isDragging.current) {
        const targetX = width / 2;
        const targetY = 170;
        const k = 0.05;
        const damping = 0.86;

        const fx = (targetX - cardPos.current.x) * k;
        const fy = (targetY - cardPos.current.y) * k;

        cardPos.current.vx = (cardPos.current.vx + fx) * damping;
        cardPos.current.vy = (cardPos.current.vy + fy + 0.5) * damping;

        cardPos.current.x += cardPos.current.vx;
        cardPos.current.y += cardPos.current.vy;
      }
    };

    const drawLanyard = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = cardPos.current.x;
      const cy = cardPos.current.y;
      const angle = (cx - anchorX) * 0.004;

      ctx.beginPath();
      ctx.moveTo(anchorX - 16, 0);
      ctx.quadraticCurveTo(anchorX - 10, cy * 0.5, cx - 12, cy - 20);
      ctx.lineTo(cx + 12, cy - 20);
      ctx.quadraticCurveTo(anchorX + 10, cy * 0.5, anchorX + 16, 0);
      ctx.fillStyle = '#111827';
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = '#18ACC2';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(anchorX, 0);
      ctx.quadraticCurveTo(anchorX, cy * 0.5, cx, cy - 20);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy - 15);
      ctx.rotate(angle);
      ctx.fillStyle = '#9ca3af';
      ctx.shadowColor = 'rgba(0,0,0,0.3)';
      ctx.shadowBlur = 6;
      ctx.fillRect(-14, -10, 28, 14);
      ctx.fillStyle = '#4b5563';
      ctx.fillRect(-6, 2, 12, 10);
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);

      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
      ctx.shadowBlur = 20;
      ctx.shadowOffsetY = 12;

      const cardW = 200;
      const cardH = 290;
      const rx = -cardW / 2;
      const ry = 0;

      const cardGradient = ctx.createLinearGradient(rx, ry, rx + cardW, ry + cardH);
      cardGradient.addColorStop(0, '#18181b');
      cardGradient.addColorStop(0.5, '#27272a');
      cardGradient.addColorStop(1, '#09090b');

      ctx.fillStyle = cardGradient;
      ctx.beginPath();
      ctx.roundRect(rx, ry, cardW, cardH, 12);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      ctx.fillStyle = '#18ACC2';
      ctx.beginPath();
      ctx.roundRect(rx, ry, cardW, 8, [12, 12, 0, 0]);
      ctx.fill();

      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.ellipse(0, ry + 16, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#52525b';
      ctx.lineWidth = 2;
      ctx.stroke();

      const photoW = 124;
      const photoH = 135;
      const photoX = -photoW / 2;
      const photoY = ry + 32;

      ctx.fillStyle = '#3f3f46';
      ctx.fillRect(photoX - 2, photoY - 2, photoW + 4, photoH + 4);

      ctx.fillStyle = '#18181b';
      ctx.fillRect(photoX, photoY, photoW, photoH);

      if (profileImage.complete && profileImage.naturalWidth > 0) {
        const targetAspect = photoW / photoH;
        const sourceAspect = profileImage.naturalWidth / profileImage.naturalHeight;
        let sourceX = 0;
        let sourceY = 0;
        let sourceWidth = profileImage.naturalWidth;
        let sourceHeight = profileImage.naturalHeight;

        if (sourceAspect > targetAspect) {
          sourceWidth = sourceHeight * targetAspect;
          sourceX = (profileImage.naturalWidth - sourceWidth) / 2;
        } else {
          sourceHeight = sourceWidth / targetAspect;
          sourceY = (profileImage.naturalHeight - sourceHeight) / 2;
        }

        ctx.drawImage(
          profileImage,
          sourceX,
          sourceY,
          sourceWidth,
          sourceHeight,
          photoX,
          photoY,
          photoW,
          photoH
        );
      }

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('BISMA REZA', 0, photoY + photoH + 22);

      ctx.fillStyle = '#18ACC2';
      ctx.font = '600 9px Inter, sans-serif';
      ctx.fillText('AI STRATEGIST & AUTOMATION', 0, photoY + photoH + 35);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '9px Inter, sans-serif';
      ctx.fillText('Greater Jakarta Area, Indonesia', 0, photoY + photoH + 47);

      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(rx + 16, photoY + photoH + 58, 20, 14);
      ctx.strokeStyle = '#d97706';
      ctx.strokeRect(rx + 16, photoY + photoH + 58, 20, 14);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx + cardW - 36, photoY + photoH + 55, 20, 20);
      ctx.fillStyle = '#000000';
      ctx.fillRect(rx + cardW - 33, photoY + photoH + 58, 6, 6);
      ctx.fillRect(rx + cardW - 23, photoY + photoH + 65, 5, 5);

      const glossGradient = ctx.createLinearGradient(rx, ry, rx + cardW, ry + cardH);
      glossGradient.addColorStop(0, 'rgba(255,255,255,0.15)');
      glossGradient.addColorStop(0.3, 'rgba(255,255,255,0.02)');
      glossGradient.addColorStop(1, 'rgba(0,0,0,0.2)');
      ctx.fillStyle = glossGradient;
      ctx.beginPath();
      ctx.roundRect(rx, ry, cardW, cardH, 12);
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      updatePhysics();
      drawLanyard();
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleMouseDown = (e: globalThis.MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const dx = mx - cardPos.current.x;
      const dy = my - cardPos.current.y;
      if (Math.sqrt(dx * dx + dy * dy) < 140) {
        isDragging.current = true;
      }
    };

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mousePos.current.x = e.clientX - rect.left;
      mousePos.current.y = e.clientY - rect.top;

      if (isDragging.current) {
        cardPos.current.vx = (mousePos.current.x - cardPos.current.x) * 0.2;
        cardPos.current.vy = (mousePos.current.y - cardPos.current.y) * 0.2;
        cardPos.current.x = mousePos.current.x;
        cardPos.current.y = mousePos.current.y;
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
    };

    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (canvas) canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center relative">
      <canvas 
        ref={canvasRef} 
        className="cursor-grab active:cursor-grabbing touch-none drop-shadow-2xl" 
      />
    </div>
  );
};

const CommandPalette = ({ isOpen, onClose, onNavigate }: { isOpen: boolean; onClose: () => void; onNavigate: (href: string) => void }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const actions = [
    { id: 'expertise', name: 'Capabilities & Core Competencies', category: 'Section', href: '#expertise', icon: CpuIcon },
    { id: 'impact', name: 'Quantified Impact & Analytics', category: 'Section', href: '#impact', icon: ZapIcon },
    { id: 'projects', name: 'AI-Driven Projects & Workflows', category: 'Section', href: '#projects', icon: FileTextIcon },
    { id: 'experience', name: 'Career Trajectory & Governance', category: 'Section', href: '#experience', icon: ShieldCheckIcon },
    { id: 'linkedin', name: 'Connect on LinkedIn', category: 'External', href: 'https://linkedin.com/in/bismareza-is-a-dev', icon: LinkedinIcon },
    { id: 'github', name: 'Explore GitHub Repositories', category: 'External', href: 'https://github.com/bismareza81/bismareza', icon: GithubIcon },
    { id: 'email', name: 'Send Email Inquiry', category: 'Contact', href: 'mailto:bismareza@outlook.com', icon: MailIcon },
  ];

  const filtered = actions.filter(action => 
    action.name.toLowerCase().includes(query.toLowerCase()) || 
    action.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/70 backdrop-blur-md p-4 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-zinc-900 border border-zinc-700 w-full max-w-xl rounded-xl shadow-2xl overflow-hidden text-zinc-100"
        onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-zinc-800">
          <SearchIcon />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search section (e.g., AI, Impact, Projects)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent px-4 py-4 text-sm focus:outline-none text-white placeholder-zinc-500 font-sans"
          />
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-zinc-400 bg-zinc-800 border border-zinc-700 rounded">ESC</kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-zinc-500">
              No matching commands found. Try "Impact" or "Projects".
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.href);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left hover:bg-zinc-800 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-zinc-800 group-hover:bg-zinc-700 rounded-md text-[#18ACC2]">
                      <Icon />
                    </span>
                    <div>
                      <div className="text-sm font-medium text-zinc-200">{item.name}</div>
                      <div className="text-xs text-zinc-500 font-mono">{item.category}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="text-zinc-600 group-hover:text-zinc-300" />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

const ContactForm = ({ darkMode }: { darkMode: boolean }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    service: 'AI Strategy & Automation',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className={`py-24 border-t relative z-10 transition-colors duration-500 ${
      darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
    }`}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className={`text-xs font-mono uppercase tracking-widest mb-2 block ${darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}`}>
            // Direct Engagement
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold mb-4">
            Reach Me Out!
          </h2>
          <p className={`font-light text-lg max-w-xl mx-auto ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Looking to automate business operations or integrate enterprise AI workflows? Send an inquiry directly.
          </p>
        </div>

        {submitted ? (
          <div className={`p-10 rounded-sm text-center space-y-4 border ${
            darkMode ? 'bg-[#0e4a54]/40 border-[#18ACC2]/50' : 'bg-[#18ACC2]/10 border-[#18ACC2]/30'
          }`}>
            <div className="w-12 h-12 bg-[#18ACC2] text-white rounded-full flex items-center justify-center mx-auto text-xl font-bold">✓</div>
            <h3 className="font-editorial text-2xl font-bold">Inquiry Received</h3>
            <p className={`text-sm max-w-md mx-auto ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
              Thank you, <strong>{formData.name}</strong>. Your consultation request regarding <strong>{formData.service}</strong> has been received. I will respond within 24 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', email: '', organization: '', service: 'AI Strategy & Automation', message: '' });
              }}
              className="mt-4 px-6 py-2.5 bg-[#18ACC2] text-white text-xs font-mono uppercase tracking-wider rounded-sm hover:bg-[#18ACC2]/80 transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className={`space-y-6 border p-8 sm:p-10 rounded-sm shadow-sm transition-colors duration-500 ${
            darkMode ? 'bg-zinc-950 border-zinc-800' : 'bg-[#F9F9FB] border-zinc-200'
          }`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Budi Santoso"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full border px-4 py-3 text-sm focus:outline-none focus:border-[#18ACC2] focus:ring-1 focus:ring-[#18ACC2] rounded-sm transition-colors ${
                    darkMode ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="budi@mail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`w-full border px-4 py-3 text-sm focus:outline-none focus:border-[#18ACC2] focus:ring-1 focus:ring-[#18ACC2] rounded-sm transition-colors ${
                    darkMode ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900'
                  }`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  Organization / Company
                </label>
                <input
                  type="text"
                  placeholder="e.g. Budi Santoso / CTO"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className={`w-full border px-4 py-3 text-sm focus:outline-none focus:border-[#18ACC2] focus:ring-1 focus:ring-[#18ACC2] rounded-sm transition-colors ${
                    darkMode ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                  darkMode ? 'text-zinc-300' : 'text-zinc-700'
                }`}>
                  Primary Interest / Service
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className={`w-full border px-4 py-3 text-sm focus:outline-none focus:border-[#18ACC2] focus:ring-1 focus:ring-[#18ACC2] rounded-sm transition-colors ${
                    darkMode ? 'bg-zinc-900 border-zinc-800 text-white' : 'bg-white border-zinc-300 text-zinc-800'
                  }`}
                >
                  <option value="AI Strategy & Automation">AI Strategy & Automation</option>
                  <option value="n8n Workflow & RAG Architecture">n8n Workflow & RAG Architecture</option>
                  <option value="Data Analytics & ROI Modeling">Data Analytics & ROI Modeling</option>
                  <option value="General Enterprise Consultation">General Enterprise Consultation</option>
                </select>
              </div>
            </div>

            <div>
              <label className={`block text-xs font-mono uppercase tracking-wider mb-2 font-semibold ${
                darkMode ? 'text-zinc-300' : 'text-zinc-700'
              }`}>
                Project Details / Message *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Briefly describe your operational bottlenecks, desired AI integration, or project timeline..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full border px-4 py-3 text-sm focus:outline-none focus:border-[#18ACC2] focus:ring-1 focus:ring-[#18ACC2] rounded-sm transition-colors ${
                  darkMode ? 'bg-zinc-900 border-zinc-800 text-white placeholder-zinc-500' : 'bg-white border-zinc-300 text-zinc-900'
                }`}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto px-8 py-4 font-medium text-sm transition-all shadow-md rounded-sm flex items-center justify-center gap-2 ${
                darkMode ? 'bg-[#18ACC2] hover:bg-[#18ACC2]/80 text-white' : 'bg-zinc-900 hover:bg-[#18ACC2] text-white'
              }`}
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Transmitting Message...
                </>
              ) : (
                'Submit Inquiry'
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

const AnimatedProjectList = ({ darkMode }: { darkMode: boolean }) => {
  const [activeTab, setActiveTab] = useState('All');

  const getTechSvgIcon = (name: string) => {
    if (name.includes('Gemini') || name.includes('Google AI')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor" fillOpacity="0.3"/></svg>;
    if (name.includes('Next.js')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"/><path d="M16 8V16M16 16L9 8M16 16L12 11.5"/></svg>;
    if (name.includes('TypeScript')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 9h5M9.5 9v7M14 16c1 1 3 1 3-1s-2-1.5-3-2 3-1.5 3-3-2-2-3-1"/></svg>;
    if (name.includes('n8n')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8.7 10.7l6.6-3.4M8.7 13.3l6.6 3.4"/></svg>;
    if (name.includes('Python')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M11.898 2C6.88 2 7.19 4.18 7.19 4.18v2.17h4.78v.67H5.41s-3.41.38-3.41 5.09c0 4.7 2.97 4.54 2.97 4.54h1.77v-2.52s-.09-2.98 2.93-2.98h4.74s2.83.04 2.83-2.73V5.09S17.47 2 11.898 2zm-2.4 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="currentColor"/><path d="M12.102 22c5.018 0 4.708-2.18 4.708-2.18v-2.17h-4.78v-.67h6.56s3.41-.38 3.41-5.09c0-4.7-2.97-4.54-2.97-4.54h-1.77v2.52s.09 2.98-2.93 2.98H9.58s-2.83-.04-2.83 2.73v5.33S6.53 22 12.102 22zm2.4-1.5a.9.9 0 1 1 0-1.8a.9.9 0 0 1 0 1.8z" fill="currentColor"/></svg>;
    if (name.includes('Machine Learning') || name.includes('SHAP')) return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="M18 9l-5 5-4-4-5 5"/></svg>;
    return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="8"/><path d="m12 8 4 4-4 4"/></svg>;
  };

  const projects = [
    {
      title: 'Googie Chatbot Enterprise Assistant',
      url: 'https://googiechatbot.netlify.app/',
      category: 'Autonomous Agents',
      description: 'Enterprise-grade conversational intelligence platform powered by Gemini API. Features multi-turn configurable workflows, policy guardrails, semantic vector search, enterprise RAG, and RBAC telemetry.',
      tech: ['Gemini API', 'Next.js App Router', 'Vector Embeddings', 'Enterprise RAG', 'TypeScript'],
      metric: '50% Faster Query Resolution',
      highlight: 'LLM Microservices & Contextual RAG Architecture'
    },
    {
      title: 'TenderCrawler Procurement Engine',
      url: 't.me/+omFPsOZ6IMRjNzdl',
      category: 'Autonomous Agents',
      description: 'Autonomous procurement intelligence bot discovering, evaluating, and categorizing B2B tender opportunities based on budget thresholds, business qualifications, and strict bidding timelines.',
      tech: ['n8n Webhook Architecture', 'Python Scraping', 'Next.js', 'Procurement Analytics'],
      metric: '80% Sourcing Time Saved',
      highlight: 'End-to-End Automated Pipeline & Scraping'
    },
    {
      title: 'Telco Churn & Attrition Intelligence',
      url: 'https://telcosubsattrition.vercel.app/',
      category: 'ML & Analytics',
      description: 'Executive analytical suite for subscriber churn prediction featuring SHAP signal interpretability, decision threshold optimization, and interactive retention ROI simulation.',
      tech: ['Random Forest ML', 'SHAP Interpretability', 'Python Data Modeling', 'Next.js UI'],
      metric: 'Saves $4,516 net profit with a +334% ROI',
      highlight: 'Predictive ROI Simulation & SHAP Explainability'
    },
    {
      title: 'Pantau Cuaca Weather Platform',
      url: 'https://weathermonicon.streamlit.app/',
      category: 'ML & Analytics',
      description: 'Real-time operational weather intelligence platform combining severe-weather anomaly alerts, exposed field asset monitoring, and proactive risk mitigation for capital infrastructure.',
      tech: ['GCP Cloud', 'Next.js', 'Weather REST APIs', 'Data Visualization'],
      metric: '100% Asset Surveillance',
      highlight: 'Real-time Anomaly Alerting & Risk Modeling'
    },
    {
      title: 'Nurul-Quran Digital Platform',
      url: 'https://pocketquran.netlify.app/',
      category: 'etc',
      description: 'A full-featured digital Quran platform built with Next.js featuring multilingual translations and integrated audio.',
      tech: ['Nextjs', 'Tailwinds', 'Audio Streaming', 'REST Webhooks'],
      metric: '0 Maintenance, infinitely scalable digital platform',
      highlight: 'API Calling & Data Pipelines'
    }
  ];

  const categories = ['All', 'Autonomous Agents', 'ML & Analytics', 'etc'];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="space-y-8">
      <div className={`flex flex-wrap gap-2 border-b pb-4 ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all rounded-sm ${
              activeTab === cat
                ? darkMode ? 'bg-[#18ACC2] text-white shadow' : 'bg-zinc-900 text-white shadow'
                : darkMode ? 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredProjects.map((project, idx) => (
          <AnimatedContent
            key={project.title}
            delay={idx * 110}
            className={`group relative border p-8 hover:shadow-2xl transition-all duration-500 rounded-sm ${
              darkMode 
                ? 'bg-zinc-900/90 border-zinc-800 hover:border-[#18ACC2]/70 text-zinc-100' 
                : 'bg-white border-zinc-200 hover:border-zinc-900 text-zinc-900'
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#18ACC2]"></span>
                <span className={`text-xs font-mono uppercase tracking-widest font-semibold ${
                  darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'
                }`}>
                  {project.category}
                </span>
              </div>
              <div className={`inline-flex items-center gap-2 border px-3 py-1 rounded-full text-xs font-bold ${
                darkMode ? 'bg-[#0e4a54]/60 border-[#18ACC2]/50 text-[#18ACC2]' : 'bg-[#18ACC2]/10 border-[#18ACC2]/30 text-[#18ACC2]'
              }`}>
                <ZapIcon /> {project.metric}
              </div>
            </div>

            <h3 className={`font-editorial text-2xl md:text-3xl font-bold mb-3 transition-colors flex items-center justify-between ${
              darkMode ? 'group-hover:text-[#18ACC2]' : 'group-hover:text-[#18ACC2]'
            }`}>
              {project.title}
              <ArrowUpRight className={`transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                darkMode ? 'text-zinc-500 group-hover:text-[#18ACC2]' : 'text-zinc-400 group-hover:text-[#18ACC2]'
              }`} />
            </h3>

            <p className={`leading-relaxed font-light mb-6 max-w-4xl text-base ${
              darkMode ? 'text-zinc-300' : 'text-zinc-600'
            }`}>
              {project.description}
            </p>

            {/^https?:\/\//i.test(project.url) ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`mb-6 inline-flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold transition-colors ${
                  darkMode
                    ? 'bg-[#18ACC2] text-white hover:bg-[#18ACC2]/80'
                    : 'bg-zinc-900 text-white hover:bg-[#18ACC2]'
                }`}
              >
                Go to <ArrowUpRight />
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="Tambahkan URL proyek pada properti url di daftar projects."
                className="mb-6 inline-flex cursor-not-allowed items-center gap-2 rounded-sm bg-zinc-400 px-4 py-2 text-sm font-semibold text-white opacity-70"
              >
                Go to
              </button>
            )}

            <div className={`pt-4 border-t ${darkMode ? 'border-zinc-800' : 'border-zinc-100'}`}>
              <ScrollVelocity 
                baseVelocity={0.32} 
                darkMode={darkMode} 
                items={project.tech.map(t => ({
                  name: t,
                  category: 'Tech Stack',
                  icon: getTechSvgIcon(t)
                }))} 
              />
            </div>
          </AnimatedContent>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const startMusicRef = useRef<() => void>(() => {});
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsCmdOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (href: string) => {
    if (href.startsWith('#')) {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.open(href, '_blank');
    }
  };

  return (
    <div className={`relative isolate min-h-screen font-sans selection:bg-[#18ACC2] selection:text-white transition-colors duration-500 ${
      darkMode ? 'bg-zinc-950 text-zinc-100' : 'bg-[#F9F9FB] text-zinc-900'
    }`}>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-editorial { font-family: 'Playfair Display', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}} />

      {!hasEntered && (
        <main
          className="portfolio-splash"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
          }}
          onTouchEnd={(event) => {
            const start = swipeStartRef.current;
            const touch = event.changedTouches[0];
            swipeStartRef.current = null;
            if (!start || start.y - touch.clientY < 70 || Math.abs(start.x - touch.clientX) > 110) return;
            startMusicRef.current();
            setHasEntered(true);
          }}
        >
          <div className="portfolio-splash__image" aria-hidden="true" />
          <div className="portfolio-splash__grain" aria-hidden="true" />
          <div className="portfolio-splash__content">
            <p className="portfolio-splash__eyebrow">BISMA REZA <span>·</span> PORTFOLIO</p>
            <h1>Ideas brewed<br /><em>into impact.</em></h1>
            <p className="portfolio-splash__intro">A collection of works in AI, data, and thoughtful digital experiences.</p>
            <button className="portfolio-splash__enter" onClick={() => {
              startMusicRef.current();
              setHasEntered(true);
            }}>
              <span>Open portfolio</span>
              <span className="portfolio-splash__arrow" aria-hidden="true">↗</span>
            </button>
            <p className="portfolio-splash__hint portfolio-splash__hint--desktop">A LITTLE CURIOSITY GOES A LONG WAY</p>
            <p className="portfolio-splash__hint portfolio-splash__hint--mobile">SWIPE UP TO OPEN <span aria-hidden="true">↑</span></p>
          </div>
          <div className="portfolio-splash__index" aria-hidden="true">01 <span>—</span> 04</div>
        </main>
      )}

      <CommandPalette 
        isOpen={isCmdOpen} 
        onClose={() => setIsCmdOpen(false)} 
        onNavigate={handleNavigate} 
      />

      <nav className={`fixed w-full top-0 backdrop-blur-md z-40 border-b transition-colors duration-500 ${
        darkMode ? 'bg-zinc-950/90 border-zinc-800/80' : 'bg-[#F9F9FB]/90 border-zinc-200/80'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="font-editorial font-bold text-2xl tracking-tight">Bisma Reza</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCmdOpen(true)}
              className={`flex items-center gap-2 border px-4 py-2 rounded-md text-xs font-mono transition-all shadow-md ${
                darkMode ? 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border-zinc-700' : 'bg-zinc-900 hover:bg-[#18ACC2] text-white border-zinc-800'
              }`}
              title="Press Ctrl+K to search navigation"
            >
              <SearchIcon />
              <span>Search Menu</span>
              <kbd className="bg-zinc-800 border border-zinc-700 px-1.5 py-0.5 rounded text-[10px] text-zinc-300">⌘K</kbd>
            </button>

            <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </div>
        </div>
      </nav>

      <header className="relative isolate flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden rounded-b-xl">
        <div className="pointer-events-none absolute inset-0 z-0">
          <GradientWaves
            horizonColor="#3B82F6"
            waveColor="#7C3AED"
            crestColor="#94a3b8"
            speed={0.4}
            amplitude={1.8}
            waveScale={1.25}
            waveRatio={0.9}
            swell={35}
            turbulence={20}
            tilt={1}
            zoom={1}
            height={5.5}
            fogDepth={35}
            detail="medium"
            brightness={1}
            opacity={1}
            mouseInteraction
            parallaxStrength={0.5}
            grain
            grainIntensity={0.025}
            />
          </div>
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-6 py-20 lg:grid-cols-12 md:py-28 items-center">
          
          <div className="lg:col-span-6 space-y-7">
            <h1 className={`font-editorial text-4xl sm:text-4xl md:text-4xl lg:text-5xl font-bold leading-[1.08] tracking-tight ${darkMode ? 'text-zinc-100' : 'text-zinc-900'}`}>
              Hi, I'm Bisma{' '}
              <span className="italic block mt-1">
                <span className={darkMode ? 'text-zinc-100' : 'text-zinc-900'}>an </span>
                <span className={darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}>
                  <TypewriterText 
                    texts={[
                      'Automation Engineer',
                      'AI & Cloud Data Analyst',
                      'Product Manager',
                      'Open Source Contributor'
                    ]} 
                  />
                </span>
              </span>
            </h1>

            <p className={`text-lg md:text-xl font-light leading-relaxed max-w-2xl backdrop-blur-2xs p-4 rounded-sm border ${
              darkMode ? 'bg-zinc-900/70 border-zinc-800 text-zinc-300' : 'bg-white/60 border-zinc-200/50 text-zinc-700'
            }`}>
              <TaglineTypewriter text= "Architecting enterprise operations through data, AI architectures, and operational governance. Bridging the gap between executive strategy, cloud analytics, and automated execution. Building systems that scale your enterprise without losing the human element. " />
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href="#contact" 
                className={`flex items-center gap-2 px-6 py-3.5 rounded-sm font-medium transition-all shadow-md ${
                  darkMode ? 'bg-[#18ACC2] hover:bg-[#18ACC2]/80 text-white' : 'bg-zinc-900 hover:bg-[#18ACC2] text-white'
                }`}
              >
                <MailIcon /> Let's Chat
              </a>
              <a 
                href="https://linkedin.com/in/bismareza-is-a-dev" 
                target="_blank" 
                rel="noreferrer" 
                className={`flex items-center gap-2 border px-6 py-3.5 rounded-sm font-medium transition-all ${
                  darkMode ? 'border-zinc-700 bg-zinc-900 hover:border-[#18ACC2] text-zinc-200' : 'border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900'
                }`}
              >
                <LinkedinIcon /> LinkedIn
              </a>
              <a 
                href="https://github.com/bismareza81/bismareza" 
                target="_blank" 
                rel="noreferrer" 
                className={`flex items-center gap-2 border px-6 py-3.5 rounded-sm font-medium transition-all ${
                  darkMode ? 'border-zinc-700 bg-zinc-900 hover:border-[#18ACC2] text-zinc-200' : 'border-zinc-300 bg-white hover:border-zinc-900 text-zinc-900'
                }`}
              >
                <GithubIcon /> GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <LanyardCard />
          </div>

        </div>
      </header>

      <section id="impact" className="bg-zinc-900 text-[#F9F9FB] py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 border-b border-zinc-800 pb-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#18ACC2] mb-2 block">
                // Performance Metrics
              </span>
              <h2 className="font-editorial text-4xl md:text-5xl font-bold">Measurable Impact</h2>
            </div>
            <p className="text-zinc-400 font-light tracking-wide max-w-md text-sm mt-4 md:mt-0">
              Rigorous operational analytics and automation results delivered for corporate and government stakeholders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="border border-zinc-800 bg-zinc-950 p-8 rounded-sm space-y-4 hover:border-[#18ACC2]/50 transition-colors">
              <div className="text-5xl lg:text-5xl font-editorial font-bold text-[#18ACC2]">
                ± <CountUpNumber end={7} suffix="Y" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Experience</h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Enterprise Experience, also <strong className="text-white font-semibold">±4 Years</strong> experience architecting automated workflows.
              </p>
            </div>

            <div className="border border-zinc-800 bg-zinc-950 p-8 rounded-sm space-y-4 hover:border-[#18ACC2]/50 transition-colors">
              <div className="text-5xl lg:text-5xl font-editorial font-bold text-[#18ACC2]">
                ± <CountUpNumber end={35} suffix="H/W" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Liberated</h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Eliminated repetitive <strong className="text-white font-semibold">data entry</strong> and directorate executive reporting tasks.
              </p>
            </div>

            <div className="border border-zinc-800 bg-zinc-950 p-8 rounded-sm space-y-4 hover:border-[#18ACC2]/50 transition-colors">
              <div className="text-5xl lg:text-5xl font-editorial font-bold text-[#18ACC2]">
                <CountUpNumber end={40} suffix="%" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Project Time Saved</h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Integrated multi-source asset masterlists for factory relocation, ensuring <strong className="text-white font-semibold">100% asset audit accuracy</strong> across operations.
              </p>
            </div>

            <div className="border border-zinc-800 bg-zinc-950 p-8 rounded-sm space-y-4 hover:border-[#18ACC2]/50 transition-colors">
              <div className="text-5xl lg:text-5xl font-editorial font-bold text-[#18ACC2]">
                <CountUpNumber end={80} suffix="%" />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono">Efficiency</h3>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Automated tender discovery via n8n & Python scraping (TenderCrawler), eliminating hundreds of manual sourcing hours.
              </p>
            </div>
          </div>

        </div>
      </section>

      <section id="projects" className="py-24 max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className={`flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2 ${
            darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'
          }`}>
            <CpuIcon /> Specialized Portfolio
          </div>
          <h2 className="font-editorial text-4xl md:text-5xl font-bold mb-4">
            Feature Projects
          </h2>
          <p className={`text-xl font-light max-w-3xl ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Designing production-grade LLM applications, RAG pipelines, and automated intelligence engines.
          </p>
        </div>

        <AnimatedProjectList darkMode={darkMode} />
      </section>

      <section id="expertise" className={`py-24 border-t transition-colors duration-500 ${
        darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-100 border-zinc-200'
      }`}>
        <AnimatedContent className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-5 space-y-10">
            <div>
              <span className={`text-xs font-mono uppercase tracking-widest mb-2 block ${darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}`}>
                // Competencies
              </span>
              <h2 className="font-editorial text-4xl font-bold mb-8">Capabilities & Tech Stack</h2>
            </div>

            <div className={`p-4 border rounded-sm shadow-xs space-y-4 overflow-hidden transition-colors duration-500 ${
              darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'
            }`}>
              <ScrollVelocity 
                baseVelocity={0.32} 
                darkMode={darkMode} 
                items={[
                  {
                    name: "Python Data Science",
                    category: "Data & ML",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M11.898 2C6.88 2 7.19 4.18 7.19 4.18v2.17h4.78v.67H5.41s-3.41.38-3.41 5.09c0 4.7 2.97 4.54 2.97 4.54h1.77v-2.52s-.09-2.98 2.93-2.98h4.74s2.83.04 2.83-2.73V5.09S17.47 2 11.898 2zm-2.4 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="currentColor"/>
                        <path d="M12.102 22c5.018 0 4.708-2.18 4.708-2.18v-2.17h-4.78v-.67h6.56s3.41-.38 3.41-5.09c0-4.7-2.97-4.54-2.97-4.54h-1.77v2.52s.09 2.98-2.93 2.98H9.58s-2.83-.04-2.83 2.73v5.33S6.53 22 12.102 22zm2.4-1.5a.9.9 0 1 1 0-1.8a.9.9 0 0 1 0 1.8z" fill="currentColor"/>
                      </svg>
                    )
                  },
                  {
                    name: "Google Cloud Platform",
                    category: "Cloud Infrastructure",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96z"/>
                      </svg>
                    )
                  },
                  {
                    name: "Gemini API & LLMs",
                    category: "Generative AI",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor" fillOpacity="0.2"/>
                      </svg>
                    )
                  },
                  {
                    name: "n8n Orchestration",
                    category: "Workflow Automation",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="6" cy="12" r="3"/>
                        <circle cx="18" cy="6" r="3"/>
                        <circle cx="18" cy="18" r="3"/>
                        <path d="M8.7 10.7l6.6-3.4"/>
                        <path d="M8.7 13.3l6.6 3.4"/>
                      </svg>
                    )
                  },
                  {
                    name: "React & Next.js",
                    category: "Web Architecture",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
                        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
                        <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
                        <circle cx="12" cy="12" r="2" fill="currentColor"/>
                      </svg>
                    )
                  },
                  {
                    name: "TypeScript",
                    category: "Enterprise JS",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="3" y="3" width="18" height="18" rx="3"/>
                        <path d="M7 9h6M10 9v8M14 17c1 1 3 1 3-1s-2-1.5-3-2 3-1.5 3-3-2-2-3-1"/>
                      </svg>
                    )
                  }
                ]} 
              />
              <ScrollVelocity 
                baseVelocity={-0.32} 
                darkMode={darkMode} 
                items={[
                  {
                    name: "BigQuery & SQL",
                    category: "Data Warehousing",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <ellipse cx="12" cy="5" rx="9" ry="3"/>
                        <path d="M21 5v14c0 1.66-4.03 3-9 3s-9-1.34-9-3V5"/>
                        <path d="M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3"/>
                      </svg>
                    )
                  },
                  {
                    name: "Supabase Backend",
                    category: "Cloud Database",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13.35 21a.75.75 0 0 1-1.28.53l-8.5-8.5A.75.75 0 0 1 4.1 11.7l6.55-6.55V21zm-2.7-18a.75.75 0 0 1 1.28-.53l8.5 8.5a.75.75 0 0 1-.53 1.33H13.35V3z"/>
                      </svg>
                    )
                  },
                  {
                    name: "Tailwind CSS",
                    category: "UI Design Tokens",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8 1 .2 1.6 1 2.4 1.8 1.4 1.4 3 3 6.4 3 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-1-.2-1.6-1-2.4-1.8-1.4-1.4-3-3-6.4-3z"/>
                      </svg>
                    )
                  },
                  {
                    name: "RAG & Vector DB",
                    category: "Semantic Search",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="4" width="16" height="16" rx="2"/>
                        <circle cx="9" cy="9" r="2"/>
                        <circle cx="15" cy="15" r="2"/>
                        <path d="M9 11v4h4"/>
                      </svg>
                    )
                  },
                  {
                    name: "Git & GitHub CI",
                    category: "Version Control",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="18" cy="18" r="3"/>
                        <circle cx="6" cy="6" r="3"/>
                        <circle cx="6" cy="18" r="3"/>
                        <path d="M6 9v6"/>
                        <path d="M9 6h6a3 3 0 0 1 3 3v6"/>
                      </svg>
                    )
                  },
                  {
                    name: "SHAP Interpretability",
                    category: "ML Explainability",
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 3v18h18"/>
                        <path d="M18 9l-5 5-4-4-5 5"/>
                      </svg>
                    )
                  }
                ]} 
              />
            </div>
          </div>

          <AnimatedContent id="experience" className="lg:col-span-7 space-y-8" delay={120}>
            <div>
              <span className={`text-xs font-mono uppercase tracking-widest mb-2 block ${darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}`}>
                // Leadership & Track Record
              </span>
              <h2 className="font-editorial text-4xl font-bold mb-8">Career Trajectory</h2>
            </div>

            <div className="space-y-10">
              <div className="relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px before:bg-[#18ACC2]">
                <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-[#18ACC2] ring-4 ring-[#18ACC2]/20"></div>
                <div className={`text-xs font-mono font-bold mb-1 uppercase tracking-wider ${darkMode ? 'text-[#18ACC2]' : 'text-[#18ACC2]'}`}>
                  2025 - Present
                </div>
                <h3 className="text-2xl font-editorial font-bold">Supervisor Research & Development</h3>
                <div className={`text-sm font-semibold mb-3 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  PT. Ayaskara Nisita Synergy
                </div>
                <ol className={`list-decimal list-inside space-y-2 text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <li>Design and deploy AI workflow automation using n8n and Google AI/Gemini integrations for operational teams.</li>
                  <li>Manage enterprise data pipelines from external APIs to central reporting infrastructure.</li>
                  <li>Provide technical consulting for AI-powered tool implementation and Google Education Plus use cases.</li>
                  <li>Lead market trend analysis to identify innovation opportunities and client demand dynamics.</li>
                </ol>
              </div>

              <div className={`relative pl-8 before:content-[''] before:absolute before:left-0 before:top-2 before:bottom-0 before:w-px ${
                darkMode ? 'before:bg-zinc-800' : 'before:bg-zinc-300'
              }`}>
                <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-zinc-500"></div>
                <div className="text-xs font-mono text-zinc-500 font-bold mb-1 uppercase tracking-wider">
                  2023 - 2025
                </div>
                <h3 className="text-2xl font-editorial font-bold">Data Analyst & AI Specialist</h3>
                <div className={`text-sm font-semibold mb-3 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  PT. Ayaskara Nisita Synergy
                </div>
                <ol className={`list-decimal list-inside space-y-2 text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <li>Evaluated and implemented workflow automation using self-hosted n8n and custom Python scripts, reducing manual reporting overhead across teams.</li>
                  <li>Maintained structural integrity and accuracy across multi-source corporate datasets to uncover decision-critical patterns for senior stakeholders.</li>
                  <li>Designed and deployed machine learning churn prediction models using Python, Random Forest, and SHAP feature importance analysis to optimize subscriber retention strategies.</li>
                  <li>Delivered analytical reports and executive-level visual data storytelling.</li>
                </ol>
              </div>

              <div className="relative pl-8">
                <div className="absolute -left-1 top-2 w-2 h-2 rounded-full bg-zinc-500"></div>
                <div className="text-xs font-mono text-zinc-500 font-bold mb-1 uppercase tracking-wider">
                  2019 - 2022
                </div>
                <h3 className="text-2xl font-editorial font-bold">PMO Support & Field Surveyor</h3>
                <div className={`text-sm font-semibold mb-3 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                  PT. SUCOFINDO
                </div>
                <ol className={`list-decimal list-inside space-y-2 text-sm leading-relaxed ${darkMode ? 'text-zinc-300' : 'text-zinc-700'}`}>
                  <li>Assured data integrity for national-scale projects while maintaining operational standards and compliance.</li>
                  <li>Managed integrated project planning, including critical path, budget allocation, and resource estimation.</li>
                  <li>Monitored portfolio performance against KPI metrics with directorate-level reporting.</li>
                  <li>Supported risk mitigation modeling and escalation resolution for operational impediments.</li>
                </ol>
              </div>
            </div>

            <div className={`pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-6 ${darkMode ? 'border-zinc-800' : 'border-zinc-200'}`}>
              <div className={`p-5 border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">Education</div>
                <div className="font-editorial font-bold text-lg">B.Sc. Applied Meteorology</div>
                <div className={`text-xs font-medium ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>IPB University (Bogor Agricultural University)</div>
              </div>

              <div className={`p-5 border ${darkMode ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}>
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-1">Certifications (2026)</div>
                <div className="font-editorial font-bold text-lg">Gemini Educator & Cloud Data Analyst</div>
                <div className={`text-xs font-medium ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>Google for Education & Google Digital Academy</div>
              </div>
            </div>

          </AnimatedContent>

        </AnimatedContent>
      </section>

      <ContactForm darkMode={darkMode} />

      <MiniPlayer show={hasEntered} registerStart={(start) => { startMusicRef.current = start; }} />

      <footer className={`py-12 text-sm border-t ${
        darkMode ? 'bg-zinc-950 text-zinc-500 border-zinc-800' : 'bg-zinc-900 text-zinc-400 border-zinc-800'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <p>© {currentYear ?? ''} . AI Strategy & Automation Specialist.</p>
            <p className="text-xs text-zinc-500 mt-1 font-mono">Made with ❤️ by Bisma Reza • All Rights Reserved</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => setIsCmdOpen(true)}
              className="text-xs font-mono bg-zinc-800 hover:bg-zinc-700 text-zinc-300 px-3 py-1.5 rounded"
            >
              Press ⌘K
            </button>
          </div>
        </div>
      </footer>

    </div>
  );
}
