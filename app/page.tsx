'use client';

import dynamic from 'next/dynamic';
import { FallbackBoot } from '@/components/app/FallbackBoot';

const SacredUniverseApp = dynamic(
  () => import('@/components/app/SacredUniverseApp').then((mod) => mod.SacredUniverseApp),
  {
    ssr: false,
    loading: () => <FallbackBoot />,
  },
);

export default function HomePage() {
  return <SacredUniverseApp />;
}
