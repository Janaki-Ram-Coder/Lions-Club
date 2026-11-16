import React, { useEffect, useState, useRef } from 'react';
import { HandHeart, Users, FolderHeart, HeartHandshake } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface StatItem {
  id: string;
  icon: React.ReactNode;
  targetValue: number;
  suffix: string;
  isMillion?: boolean;
  label: string;
}

export const HeroStatsBar: React.FC = () => {
  const { district, clubs, members } = useData();
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Immediate fallback trigger after small delay
    const timer = setTimeout(() => {
      setInView(true);
    }, 150);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  const stats: StatItem[] = [
    {
      id: 'clubs',
      icon: (
        <svg className="w-10 h-10 text-[#f59e0b]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Heart */}
          <path d="M24 18c-2.5-4-7.5-4-10-1.5s-2.5 7.5 1 10.5l9 9 9-9c3.5-3 3.5-8 1-10.5s-7.5-2.5-10 1.5z" />
          {/* Supporting Hand */}
          <path d="M10 33h6c2 0 4 .8 5.5 2.2l2.5 2.5a2 2 0 0 0 2.8 0l1.2-1.2c.8-.8 1.8-1.2 2.8-1.2h7.2a3 3 0 0 1 3 3v1a2 2 0 0 1-2 2H10a4 4 0 0 1-4-4v-2.3a2 2 0 0 1 2-2z" />
        </svg>
      ),
      targetValue: clubs.length > 0 ? clubs.length : 7,
      suffix: '',
      label: 'Clubs',
    },
    {
      id: 'members',
      icon: (
        <svg className="w-10 h-10 text-[#f59e0b]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Left Figure */}
          <circle cx="17" cy="14" r="5" />
          <path d="M10 34c0-6 4-9 9-9 2 0 3.5.5 5 1.5" />
          {/* Right Figure */}
          <circle cx="31" cy="14" r="5" />
          <path d="M38 34c0-6-4-9-9-9-2 0-3.5.5-5 1.5" />
          {/* Connection / Bow */}
          <path d="M16 38c3-2 13-2 16 0" />
        </svg>
      ),
      targetValue: members.length > 0 ? members.length : 296,
      suffix: '+',
      label: 'Members',
    },
    {
      id: 'projects',
      icon: (
        <svg className="w-10 h-10 text-[#f59e0b]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Heart with inner detail */}
          <path d="M24 16c-2.5-4-7-4-9.5-1.5S12 21 15 24l9 9 9-9c3-3 3-6.5.5-9s-7-2.5-9.5 1.5z" />
          <path d="M20 18c1-1.5 3-1.5 4 0" />
          {/* Open Palm */}
          <path d="M12 33h7c2.5 0 4.5 1 6 2.5l2 2a1.5 1.5 0 0 0 2.2 0l1.8-1.8c.6-.6 1.4-.9 2.2-.9h5.8a2.5 2.5 0 0 1 2.5 2.5v.5a2 2 0 0 1-2 2H12a3.5 3.5 0 0 1-3.5-3.5V35a2 2 0 0 1 2-2z" />
        </svg>
      ),
      targetValue: 1000,
      suffix: '+',
      label: 'Projects',
    },
    {
      id: 'lives',
      icon: (
        <svg className="w-10 h-10 text-[#f59e0b]" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {/* Outer Big Heart */}
          <path d="M24 11c-4.5-6-13-5-17 0-4.5 5.5-3.5 13 3 19l14 13 14-13c6.5-6 7.5-13.5 3-19-4-5-12.5-6-17 0z" />
          {/* Figures Inside Heart */}
          <circle cx="24" cy="21" r="3" />
          <path d="M19 32c0-3.5 2.2-5.5 5-5.5s5 2 5 5.5" />
          <path d="M16 29c-1-2.5.5-4.5 2-5" />
          <path d="M32 29c1-2.5-.5-4.5-2-5" />
        </svg>
      ),
      targetValue: 1,
      suffix: 'M+',
      isMillion: true,
      label: 'Lives Impacted',
    },
  ];

  return (
    <div
      ref={containerRef}
      id="hero-impact-stats-bar"
      className="w-full max-w-2xl bg-[#081832] rounded-xl border border-slate-700/80 px-2 py-2.5 sm:p-4 shadow-xl transition-all"
    >
      <div className="grid grid-cols-4 divide-x divide-slate-700/60 items-center">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className="flex flex-col items-center justify-center text-center px-1 sm:px-2 py-0.5 space-y-0.5 sm:space-y-1"
          >
            {/* Gold Icon */}
            <div className="flex items-center justify-center mb-0.5 text-[#f59e0b] drop-shadow-xs transition-transform duration-300 hover:scale-105 [&>svg]:w-6 [&>svg]:h-6 sm:[&>svg]:w-9 sm:[&>svg]:h-9 lg:[&>svg]:w-10 lg:[&>svg]:h-10">
              {stat.icon}
            </div>

            {/* Increasing Count Number */}
            <div className="text-sm sm:text-2xl lg:text-3xl font-black font-sans tracking-tight text-[#f59e0b] leading-none sm:leading-tight">
              <AnimatedCounter
                target={stat.targetValue}
                suffix={stat.suffix}
                start={inView}
                duration={1800}
              />
            </div>

            {/* Label */}
            <div className="text-[10px] sm:text-xs lg:text-sm font-semibold text-white tracking-normal leading-tight truncate max-w-full">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  start: boolean;
  duration?: number;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix,
  start,
  duration = 1800,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) {
      setCount(0);
      return;
    }

    let startTimestamp: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Smooth ease-out exponential cubic curve
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      const currentCount = Math.floor(easeOutProgress * target);

      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [start, target, duration]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};
