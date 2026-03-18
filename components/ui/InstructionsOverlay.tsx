'use client';

interface InstructionsOverlayProps {
  compact: boolean;
}

export function InstructionsOverlay({ compact }: InstructionsOverlayProps) {
  return (
    <div className="pointer-events-none fixed left-1/2 top-[106px] z-30 hidden -translate-x-1/2 lg:block">
      <div className="glass-panel rounded-full px-5 py-3 text-xs tracking-[0.16em] text-slate-200">
        {compact
          ? 'Drag to look around  |  Scroll to travel  |  Click divine markers'
          : 'Drag to look around   |   Scroll to travel   |   Click divine markers to discover deities'}
      </div>
    </div>
  );
}
