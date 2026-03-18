export type Vec3 = [number, number, number];

export type RealmStyle =
  | 'ocean'
  | 'creation'
  | 'mountain'
  | 'lotus'
  | 'wisdom'
  | 'gateway'
  | 'wind'
  | 'warrior'
  | 'forest'
  | 'royal'
  | 'goddess'
  | 'transcendent'
  | 'sun'
  | 'storm'
  | 'spear';

export interface ColorTheme {
  accent: string;
  aura: string;
  panelGlow: string;
  particle: string;
  fog: string;
}

export interface DeityAttribute {
  label: string;
  value: string;
}

export interface DeityInfo {
  id: string;
  name: string;
  title: string;
  realm: string;
  realmId: string;
  shortDescription: string;
  fullDescription: string;
  symbolism: string[];
  attributes: DeityAttribute[];
  mantra: string;
  howToPray: string[];
  offerings: string[];
  festivals: string[];
  bestDayTimeRituals: string[];
  colorTheme: ColorTheme;
  position: Vec3;
  cameraOffset: Vec3;
  sceneStyle: RealmStyle;
  markerLabel: string;
  featured: boolean;
}

export interface DivineRealm {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  center: Vec3;
  cameraPosition: Vec3;
  cameraTarget: Vec3;
  accent: string;
  symbol: string;
  primaryDeityId: string;
}
