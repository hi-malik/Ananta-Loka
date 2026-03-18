'use client';

import { useEffect, useState } from 'react';

interface ViewportProfile {
  isMounted: boolean;
  isCompact: boolean;
  webglSupported: boolean;
  isMobileFallback: boolean;
}

function detectWebGLSupport() {
  if (typeof window === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');

    if (!gl) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

export function useViewportProfile() {
  const [profile, setProfile] = useState<ViewportProfile>({
    isMounted: false,
    isCompact: false,
    webglSupported: true,
    isMobileFallback: false,
  });

  useEffect(() => {
    const update = () => {
      const compact = window.innerWidth < 1100;
      const webglSupported = detectWebGLSupport();

      setProfile({
        isMounted: true,
        isCompact: compact,
        webglSupported,
        isMobileFallback: !webglSupported,
      });
    };

    update();
    window.addEventListener('resize', update);

    return () => window.removeEventListener('resize', update);
  }, []);

  return profile;
}
