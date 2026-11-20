import React from 'react';
import { Camera, Compass, Sparkles, MessageSquare, Image, Settings, Box } from 'lucide-react';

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
  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(9, 12, 19, 0.85)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid var(--border-subtle)',
      padding: '10px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
    }}>
      {/* Brand Logo & Name */}
      <div 
        onClick={() => setActiveTab('library')}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
      >
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #ec4899)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 16px rgba(59, 130, 246, 0.4)',
        }}>
          <Camera size={20} color="#ffffff" strokeWidth={2.4} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '18px', fontWeight: 800, letterSpacing: '-0.02em', color: '#ffffff' }}>
              PoseMate
            </span>
            <span style={{
              fontSize: '10px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              background: 'linear-gradient(135deg, #38bdf8, #818cf8)',
              color: '#090c13',
              padding: '2px 6px',
              borderRadius: '4px',
            }}>
              AI
            </span>
          </div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            Smart Photography Coach
          </span>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        background: 'rgba(255, 255, 255, 0.04)',
        padding: '4px',
        borderRadius: 'var(--radius-full)',
        border: '1px solid var(--border-subtle)',
      }}>
        <button
          onClick={() => setActiveTab('camera')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'camera' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'camera' 
              ? 'linear-gradient(135deg, #3b82f6, #6366f1)' 
              : 'transparent',
            boxShadow: activeTab === 'camera' ? '0 2px 10px rgba(59, 130, 246, 0.4)' : 'none',
          }}
        >
          <Camera size={15} />
          <span>Live Coach</span>
          {isCameraActive && (
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              boxShadow: '0 0 6px #10b981',
            }} />
          )}
        </button>

        <button
          onClick={() => setActiveTab('avatar3d')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'avatar3d' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'avatar3d'
              ? 'linear-gradient(135deg, #0284c7, #38bdf8)'
              : 'transparent',
            boxShadow: activeTab === 'avatar3d' ? '0 2px 10px rgba(56, 189, 248, 0.4)' : 'none',
          }}
        >
          <Box size={15} />
          <span>3D Avatar</span>
          <span style={{
            fontSize: '9px',
            fontWeight: 800,
            padding: '1px 5px',
            borderRadius: '3px',
            backgroundColor: activeTab === 'avatar3d' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(56, 189, 248, 0.25)',
            color: activeTab === 'avatar3d' ? '#ffffff' : '#38bdf8',
          }}>
            3D
          </span>
        </button>

        <button
          onClick={() => setActiveTab('environment')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'environment' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'environment' 
              ? 'linear-gradient(135deg, #a855f7, #ec4899)' 
              : 'transparent',
            boxShadow: activeTab === 'environment' ? '0 2px 10px rgba(168, 85, 247, 0.4)' : 'none',
          }}
        >
          <Sparkles size={15} />
          <span>Scan Surroundings</span>
          <span style={{
            fontSize: '9px',
            fontWeight: 800,
            padding: '1px 5px',
            borderRadius: '3px',
            backgroundColor: activeTab === 'environment' ? 'rgba(255, 255, 255, 0.3)' : 'rgba(168, 85, 247, 0.3)',
            color: activeTab === 'environment' ? '#ffffff' : '#c084fc',
          }}>
            AI
          </span>
        </button>

        <button
          onClick={() => setActiveTab('library')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'library' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'library' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
          }}
        >
          <Compass size={15} />
          <span>Poses</span>
        </button>

        <button
          onClick={() => setActiveTab('scenes')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'scenes' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'scenes' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
          }}
        >
          <Sparkles size={15} />
          <span>Scenes</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'chat' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'chat' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
          }}
        >
          <MessageSquare size={15} />
          <span>Ask AI</span>
        </button>

        <button
          onClick={() => setActiveTab('gallery')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: 'var(--radius-full)',
            fontSize: '13px',
            fontWeight: 600,
            color: activeTab === 'gallery' ? '#ffffff' : 'var(--text-secondary)',
            background: activeTab === 'gallery' ? 'rgba(255, 255, 255, 0.12)' : 'transparent',
            position: 'relative',
          }}
        >
          <Image size={15} />
          <span>Gallery</span>
          {favoritesCount > 0 && (
            <span style={{
              background: '#ec4899',
              color: 'white',
              fontSize: '10px',
              padding: '1px 5px',
              borderRadius: '10px',
              fontWeight: 700,
            }}>
              {favoritesCount}
            </span>
          )}
        </button>
      </nav>

      {/* Right controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => setActiveTab('settings')}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: activeTab === 'settings' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
          title="Settings and Calibration"
        >
          <Settings size={17} />
        </button>
      </div>
    </header>
  );
};
