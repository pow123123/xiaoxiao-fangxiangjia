import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Compass, Home, MapPin, Mic } from 'lucide-react';
import { BOTTOM_NAV_TABS, type NavTabItem } from '../data/navigation';
import { useApp } from '../context/AppContext';

export interface BottomNavBarProps {
  readonly className?: string;
}

function renderTabIcon(id: NavTabItem['id'], active: boolean): React.ReactElement {
  const cls = `h-5 w-5 ${active ? 'stroke-[2.7]' : 'stroke-[2.2]'}`;
  switch (id) {
    case 'home':
      return <Home className={cls} />;
    case 'deduction':
      return <Compass className={cls} />;
    case 'home-map':
      return <MapPin className={cls} />;
    case 'quiz':
      return <Mic className={cls} />;
  }
}

export function BottomNavBar({ className = '' }: BottomNavBarProps): React.ReactElement {
  const location = useLocation();
  const { speech } = useApp();

  return (
    <nav
      aria-label="底部导航"
      className={`fixed bottom-0 left-0 right-0 z-40 px-4 pb-safe pt-2 pointer-events-none ${className}`}
    >
      <div className="pointer-events-auto mx-auto grid max-w-md grid-cols-4 gap-1 rounded-full border-2 border-pastel-border-mint dark:border-soft-sage-slate/40 bg-storybook-paper-white/95 dark:bg-deep-pine-ink/95 p-1.5 shadow-sticker-dock backdrop-blur-md">
        {BOTTOM_NAV_TABS.map((tab) => {
          const isActive =
            tab.path === '/'
              ? location.pathname === '/' || location.pathname === '/compass'
              : location.pathname.startsWith(tab.path);

          return (
            <Link
              key={tab.id}
              to={tab.path}
              onClick={() => speech.playPop()}
              className={`tactile-btn flex flex-col items-center justify-center gap-0.5 rounded-full py-2 text-xs font-extrabold transition-colors ${
                isActive
                  ? 'bg-mint-meadow-green text-storybook-paper-white shadow-storybook-sm'
                  : 'text-soft-sage-slate dark:text-soft-mint-mist/80 hover:bg-soft-mint-mist/60 dark:hover:bg-primary/20'
              }`}
            >
              {renderTabIcon(tab.id, isActive)}
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
