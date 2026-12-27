import React from 'react';
import { Camera, Compass, ScanLine, Layers, MessageSquare, Image, Settings, Box } from 'lucide-react';

export type ActiveTab = 'camera' | 'avatar3d' | 'environment' | 'library' | 'scenes' | 'chat' | 'gallery' | 'settings';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  isCameraActive: boolean;
  favoritesCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isCameraActive,
  favoritesCount,
}) => {
  const navItems: Array<{
    id: Exclude<ActiveTab, 'settings'>;
    label: string;
    icon: React.ReactNode;
    badge?: string;
    liveDot?: boolean;
  }> = [
    { id: 'camera', label: 'Live coach', icon: <Camera size={16} strokeWidth={1.5} />, liveDot: isCameraActive },
    { id: 'avatar3d', label: '3D studio', icon: <Box size={16} strokeWidth={1.5} /> },
    { id: 'environment', label: 'Scan scene', icon: <ScanLine size={16} strokeWidth={1.5} /> },
    { id: 'library', label: 'Poses', icon: <Compass size={16} strokeWidth={1.5} /> },
    { id: 'scenes', label: 'Scenes', icon: <Layers size={16} strokeWidth={1.5} /> },
    { id: 'chat', label: 'Coach chat', icon: <MessageSquare size={16} strokeWidth={1.5} /> },
    {
      id: 'gallery',
      label: 'Gallery',
      icon: <Image size={16} strokeWidth={1.5} />,
      badge: favoritesCount > 0 ? String(favoritesCount) : undefined,
    },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: '56px',
        backgroundColor: 'var(--bg-deep)',
        borderBottom: '1px solid var(--hairline)',
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
      }}
    >
      {/* Brand mark & wordmark */}
      <button
        type="button"
        onClick={() => setActiveTab('library')}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          flexShrink: 0,
          textAlign: 'left',
        }}
      >
        <img
          src="/logo.svg"
          alt="PoseMate AI"
          width={32}
          height={32}
          style={{ display: 'block', borderRadius: '8px' }}
        />
        <span
          style={{
            fontSize: '16px',
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: 'var(--text-primary)',
          }}
        >
          PoseMate AI
        </span>
      </button>

      {/* Primary navigation */}
      <nav
        aria-label="Primary navigation"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          padding: '4px',
          borderRadius: '10px',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--hairline)',
        }}
      >
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              style={{
                height: '32px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 12px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isActive ? 'var(--bg-raised)' : 'transparent',
                border: isActive ? '1px solid var(--hairline-strong)' : '1px solid transparent',
                boxShadow: isActive ? 'var(--highlight-top)' : 'none',
              }}
            >
              <span style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)', display: 'inline-flex' }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.liveDot && (
                <span
                  aria-label="Camera active"
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--positive)',
                  }}
                />
              )}
              {item.badge && (
                <span
                  className="mono-num"
                  style={{
                    fontSize: '11px',
                    color: 'var(--text-muted)',
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Settings trigger */}
      <button
        type="button"
        onClick={() => setActiveTab('settings')}
        aria-label="Settings and calibration"
        title="Settings and calibration"
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '8px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: activeTab === 'settings' ? 'var(--bg-raised)' : 'transparent',
          border: '1px solid var(--hairline)',
          color: 'var(--text-secondary)',
        }}
      >
        <Settings size={16} strokeWidth={1.5} />
      </button>
    </header>
  );
};
