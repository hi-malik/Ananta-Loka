# Sacred Cosmic Universe

A respectful, cinematic, exploratory 3D website inspired by the Hindu cosmic universe.

This project presents a spiritual, museum-like cosmic experience built with **Next.js**, **React**, **TypeScript**, **React Three Fiber**, **Drei**, **Framer Motion**, and **Tailwind CSS**. The user enters a divine universe centered on **Vishnu reclining on Shesha in the Kshira Sagara**, with **Brahma on the lotus of creation**, **Shiva in a meditative Kailash-like cosmic zone**, and multiple additional deity realms distributed across a larger sacred cosmos.

The implementation uses **stylized placeholder geometry, aura systems, portals, particles, procedural ambience, and hologram UI panels** so the architecture is ready for future replacement with premium 3D assets, shader work, voiceovers, or licensed ambient music.

## Experience highlights

- Dramatic cinematic landing intro
- Free 3D exploration on desktop with orbit + travel movement
- Sacred cosmic regions with distinct atmosphere and lighting
- Data-driven deity system with reusable content model
- Hologram-style information panels with prayer guidance
- Floating divine markers and realm portals
- Ambient procedural audio with mute/unmute controls
- Mobile-friendly fallback devotional atlas
- Reduced-motion aware animation behavior
- Clean project organization for future asset replacement

## Included deities

Major content entries are included for:

- Vishnu
- Brahma
- Shiva
- Lakshmi
- Saraswati
- Ganesha
- Hanuman
- Durga
- Krishna
- Rama

Additional sample realms are also included for:

- Parvati
- Kali
- Kartikeya
- Surya
- Indra

## Tech stack

- Next.js (App Router)
- React
- TypeScript
- Three.js
- React Three Fiber
- Drei helpers
- React Three Postprocessing
- Framer Motion
- Tailwind CSS v4
- Web Audio API for generated ambient audio

## Requirements

- **Node.js 20.9+**
- npm 10+ recommended

## Getting started

```bash
npm install
npm run dev
```

Open the local development URL shown in the terminal.

## Production build

```bash
npm run build
npm run start
```

## Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project structure

```text
sacred-cosmic-universe/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── app/
│   │   ├── FallbackBoot.tsx
│   │   └── SacredUniverseApp.tsx
│   ├── ui/
│   │   ├── HologramPanel.tsx
│   │   ├── InstructionsOverlay.tsx
│   │   ├── IntroOverlay.tsx
│   │   ├── MiniMap.tsx
│   │   ├── MobileSacredAtlas.tsx
│   │   ├── SidebarNavigator.tsx
│   │   └── TopBar.tsx
│   └── universe/
│       ├── UniverseCanvas.tsx
│       └── scene/
│           ├── CosmicBackdrop.tsx
│           ├── DeityMarker.tsx
│           ├── ExplorerRig.tsx
│           └── MajorRealms.tsx
├── data/
│   ├── deities.ts
│   └── realms.ts
├── hooks/
│   ├── useAmbientAudio.ts
│   ├── useReducedMotion.ts
│   └── useViewportProfile.ts
├── public/
│   ├── assets/
│   │   └── 3d/
│   ├── audio/
│   └── icons/
├── types/
│   └── deity.ts
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── next-env.d.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## Architecture overview

### 1. App shell

- `app/page.tsx` loads the experience dynamically so the 3D scene stays client-side.
- `components/app/SacredUniverseApp.tsx` coordinates the intro, navigation state, active realm, selected deity, audio, and mobile fallback behavior.

### 2. Scene system

- `components/universe/UniverseCanvas.tsx` sets up the R3F canvas, lights, fog, performance helpers, and postprocessing.
- `ExplorerRig.tsx` manages camera easing, orbit controls, and keyboard travel.
- `CosmicBackdrop.tsx` creates stars, nebula-like glow spheres, and drifting sparkles.
- `MajorRealms.tsx` renders the major symbolic environments and portals.

### 3. UI system

- `IntroOverlay.tsx` provides the cinematic entry layer.
- `SidebarNavigator.tsx` provides quick deity navigation.
- `MiniMap.tsx` gives a realm travel control.
- `HologramPanel.tsx` displays mythology, symbolism, prayer guidance, offerings, and observances.
- `MobileSacredAtlas.tsx` provides the touch-friendly fallback experience.

### 4. Content model

- `types/deity.ts` defines the deity and realm interfaces.
- `data/deities.ts` contains the structured data for each deity.
- `data/realms.ts` contains the realm and camera data.

## Customizing deity content

Update `data/deities.ts` to change any deity’s:

- name and title
- short and long descriptions
- symbolism bullets
- prayer guidance
- offerings and observances
- color theme
- scene position
- camera offset
- marker label
- featured status

Each deity is defined in a single reusable object, so UI and interaction logic update automatically.

## Replacing placeholder 3D content with final assets

The current scene uses respectful symbolic geometry instead of figurative production models. To upgrade the visuals:

1. Place your final models in `public/assets/3d/`
2. Replace or augment the realm-specific placeholder groups inside `components/universe/scene/MajorRealms.tsx`
3. Keep the existing deity positions, camera offsets, and marker logic if you want the interaction system to remain unchanged
4. Add custom materials, normal maps, or HDR-based lighting as needed
5. Keep the marker and hologram panel system so users can still explore and learn

### Recommended upgrade path

- Replace Vishnu, Brahma, and Shiva with carefully art-directed GLB models
- Add environment maps and volumetric light shafts
- Replace simple portal rings with shader-based sacred gateways
- Add licensed ambient music in `public/audio/`
- Add iconography or realm symbols in `public/icons/`

## Audio behavior

This starter does **not** rely on external audio files by default.

Instead, it generates a subtle meditative sound bed with the **Web Audio API**, including:

- soft drone textures
- filtered cosmic ambience
- gentle interaction chimes
- realm-sensitive tonal profile changes

If you prefer recorded ambience, you can add files under `public/audio/` and swap the audio hook implementation.

## Accessibility and responsiveness

Included considerations:

- keyboard support for major UI controls
- escape to close active hologram panel
- reduced-motion aware camera and scene behavior
- high-contrast text overlays
- mobile-friendly fallback experience when touch + compact view is detected
- UI overlays remain explorable without trapping the user in a modal

## Cultural and creative notes

This project is designed to be **respectful, devotional in tone, educational, and non-parodic**.

The current visuals intentionally avoid cartoon treatment and instead use:

- symbolic forms
- sacred atmosphere
- restrained motion
- luminous environmental storytelling
- simple, respectful prayer guidance

Prayer practices vary significantly by **sampradaya, family tradition, temple custom, and region**, so the included devotional guidance is intentionally general and respectful rather than prescriptive.

## Performance notes

The project already includes:

- adaptive DPR
- adaptive event handling
- lightweight procedural scene elements
- mobile fallback mode
- reduced-motion support
- asset-free starter visuals for fast iteration

## Suggested next enhancements

- GLTF/GLB deity and environment assets
- custom shaders for cosmic ocean and aura fields
- localized language support
- narrated deity stories
- richer minimap and guided pilgrimage mode
- better audio mixing with layered regional soundscapes
- SEO pages for deity profiles outside the 3D scene

## License note

This repository is provided as a custom project starter. Make sure any future 3D models, textures, audio, fonts, and sacred imagery you add are properly licensed and used respectfully.
