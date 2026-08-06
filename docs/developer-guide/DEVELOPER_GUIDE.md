# Developer Guide & Architecture Manual

## Overview
Stellar X is an interactive space learning web application structured around a **Curriculum-Owned Modular Architecture**.

## Architecture Boundaries
1. **Frontend (`src/frontend/`)**: Reusable UI components, layout templates, navigation transitions, and platform page views.
2. **Engine (`src/engine/`)**: Generic 3D R3F runtime capability, camera controllers, timeline engines, physics calculators, and registries.
3. **Groups (`src/groups/`)**: Curriculum group ownership (Group A, Group B, Group C). Each group physically owns its mission implementations.
4. **Shared (`src/shared/`)**: Shared graphics (Earth, Shaders, Starfields), Zustand store (`gameStore.ts`).
5. **Types (`src/types/`)**: Shared TypeScript interface definitions (`mission.ts`).

## Developer Workflow
- Each developer owns their respective group's mission implementation.
- Engine capabilities remain in `src/engine/`. Mission behaviors live inside `src/groups/group-*/missions/`.
