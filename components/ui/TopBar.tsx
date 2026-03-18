'use client';

interface TopBarProps {
  realmName: string;
  compact: boolean;
  audioEnabled: boolean;
  audioSupported: boolean;
  onToggleAudio: () => void | Promise<void>;
  onHome: () => void;
}

export function TopBar({ realmName, compact, audioEnabled, audioSupported, onToggleAudio, onHome }: TopBarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4">
      <div className="glass-panel pointer-events-auto flex w-full max-w-[1500px] flex-col gap-3 rounded-[28px] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.42em] text-sky-200/70">Sacred Cosmic Universe</p>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h2 className="font-serif text-2xl text-white sm:text-3xl">Divine Universe Explorer</h2>
            <span className="deity-chip">Current realm: {realmName}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button type="button" className="sacred-button-secondary" onClick={onHome}>
            Return to cosmic ocean
          </button>
          <button type="button" className="sacred-button-secondary" onClick={() => void onToggleAudio()}>
            {audioSupported ? (audioEnabled ? 'Mute ambience' : 'Unmute ambience') : 'Audio unavailable'}
          </button>
          {!compact && <span className="deity-chip">Respectful educational and devotional-inspired experience</span>}
        </div>
      </div>
    </header>
  );
}
