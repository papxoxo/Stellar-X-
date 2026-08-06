# PROJECT ARCHITECTURE AUDIT REPORT

> **Audit Mode**: Strict READ-ONLY Architectural Audit. No source files were created, moved, renamed, updated, or deleted.

---

## 1. Complete Architecture Directory Tree

Starting from `src/`, below is the complete, un-truncated tree listing **every directory and file** without summarization or omission.

```text
src/
    App.css
    App.tsx
    index.css
    main.tsx
    aira/
    assets/
            AssetManager.ts
            hero.png
            react.svg
            vite.svg
    audio/
    components/
            AIRAAssistant.tsx
            CinematicLaunchSequence.tsx
            Confetti.tsx
            InMissionSpaceEnvironment.tsx
            MissionProgress.tsx
            SpaceshipDoorTransition.tsx
            SplineScene.tsx
            StarFieldCanvas.tsx
            VisualizationModal.tsx
    course/
            group-a/
                    config.ts
                    index.ts
                    missions/
                            mission-2-space-secrets/
                                    index.ts
                                    mission.config.ts
                            mission-3/
                                    index.ts
                                    mission.config.ts
                            mission-4/
                                    index.ts
                                    mission.config.ts
                            mission-5/
                                    index.ts
                                    mission.config.ts
                            stellar-voyage/
                                    index.ts
                                    activities/
                                    aira/
                                    animations/
                                    assets/
                                    completion/
                                    hooks/
                                    quiz/
                                    screens/
                                    truth-or-bluff/
                                    types/
                    shared/
                            activities/
                            aira/
                            assets/
                            completion/
                            hooks/
                            quiz/
                            truth-or-bluff/
                            types/
            group-b/
                    config.ts
                    index.ts
                    missions/
                            mission-2-space-tech-explained/
                                    index.ts
                                    mission.config.ts
                            mission-3/
                                    index.ts
                                    mission.config.ts
                            mission-4/
                                    index.ts
                                    mission.config.ts
                            mission-5/
                                    index.ts
                                    mission.config.ts
                            stellar-voyage/
                                    index.ts
                                    activities/
                                    aira/
                                    animations/
                                    assets/
                                    completion/
                                    hooks/
                                    quiz/
                                    screens/
                                    truth-or-bluff/
                                    types/
                    shared/
                            activities/
                            aira/
                            assets/
                            completion/
                            hooks/
                            quiz/
                            truth-or-bluff/
                            types/
            group-c/
                    config.ts
                    index.ts
                    missions/
                            mission-2-space-engineering/
                                    index.ts
                                    mission.config.ts
                            mission-3/
                                    index.ts
                                    mission.config.ts
                            mission-4/
                                    index.ts
                                    mission.config.ts
                            mission-5/
                                    index.ts
                                    mission.config.ts
                            stellar-voyage/
                                    index.ts
                                    activities/
                                    aira/
                                    animations/
                                    assets/
                                    completion/
                                    hooks/
                                    quiz/
                                    screens/
                                    truth-or-bluff/
                                    types/
                    shared/
                            activities/
                            aira/
                            assets/
                            completion/
                            hooks/
                            quiz/
                            truth-or-bluff/
                            types/
    data/
            curriculum.ts
    engine/
            CameraDirector.ts
            GroupPathwayManager.ts
            InteractionManager.ts
            MissionRegistry.ts
            ObjectRegistry.ts
            PhysicsController.ts
            StellarVoyageEngine.tsx
            TimelineEngine.ts
            director/
                    AISceneDirector.ts
    frontend/
            animations/
            layouts/
            navigation/
            themes/
    graphics/
            earth/
                    ModularEarth.tsx
            effects/
            environment/
                    AIDirectedEnvironment.tsx
                    AsteroidField.tsx
                    ImageInspired3DSpaceEnvironment.tsx
                    R3FQuizEnvironmentCanvas.tsx
                    RichStarfield.tsx
                    SaturnRingsMesh.tsx
                    StarfieldLayer.tsx
            materials/
            procedural/
                    HolographicAIRACompanion.tsx
                    aurora/
                            ProceduralAurora.tsx
                    blackhole/
                            ProceduralBlackHole.tsx
                    nebula/
                            ProceduralNebula.tsx
            shaders/
                    AtmosphereShader.ts
    missions/
            types.ts
            ISSMission/
                    ISSObjects.tsx
                    ISSScene.tsx
                    ISSTimeline.ts
            stellar-voyage/
                    index.ts
                    activities/
                    aira/
                    animations/
                    assets/
                    completion/
                    hooks/
                    quiz/
                    screens/
                    truth-or-bluff/
                    types/
    modules/
            group-a/
                    index.ts
                    missions/
                            stellar-voyage/
                                    index.ts
            group-b/
                    index.ts
                    missions/
                            stellar-voyage/
                                    index.ts
            group-c/
                    index.ts
                    missions/
                            stellar-voyage/
                                    index.ts
    overlay/
            EngineControls.tsx
            OrbitCounterHUD.tsx
    pages/
            IntroductionPage.tsx
            LandingPage.tsx
            MissionAccomplished.tsx
            MissionLibrary.tsx
            MissionPlaceholder.tsx
            ModuleOverview.tsx
            QuizChallenge.tsx
            TruthOrBluff.tsx
    store/
            gameStore.ts
    utils/
            audio.ts
            splineRegistry.ts
```

---

## 2. Folder Purpose & File Usage

### Folder: `src/`

**Purpose:**
Root source directory containing the entire web application entry points, pages, engine, graphics, course groupings, and mission logic.

**Files in folder:**

#### `App.css`
* **Purpose**: Global application style rules and layout utilities.
* **Imported by**: None (Not directly imported)
* **Classification**: `Global`

#### `App.tsx`
* **Purpose**: Root application component handling view state switching between landing page, library, module overview, and interactive missions.
* **Imported by**: `src/main.tsx`
* **Classification**: `Global`

#### `index.css`
* **Purpose**: Tailwind / CSS design system tokens, keyframe animations, glassmorphism styles, and typography rules.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global`

#### `main.tsx`
* **Purpose**: Vite entry point mounting React root element to DOM.
* **Imported by**: None (Not directly imported)
* **Classification**: `Global`

---

### Folder: `src/aira/`

**Purpose:**
Folder intended for AIRA AI Assistant specific logic or assets.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/assets/`

**Purpose:**
Static visual and media assets (images, SVGs) along with runtime AssetManager helper.

**Files in folder:**

#### `AssetManager.ts`
* **Purpose**: Central asset preloading, texture loading, and audio asset registry helper.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `hero.png`
* **Purpose**: Hero section graphic image asset.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `react.svg`
* **Purpose**: React logo asset.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `vite.svg`
* **Purpose**: Vite logo asset.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/audio/`

**Purpose:**
Audio files directory intended for mission and ambient background sound effects.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/components/`

**Purpose:**
Shared, reusable React UI components used across landing, navigation, mission environments, dynamic overlays, and visual effects.

**Files in folder:**

#### `AIRAAssistant.tsx`
* **Purpose**: Interactive AI avatar dialog card component providing dynamic mission assistance.
* **Imported by**: `src/pages/IntroductionPage.tsx`, `src/pages/LandingPage.tsx`, `src/pages/MissionAccomplished.tsx`, `src/pages/MissionLibrary.tsx` (+4 more)
* **Classification**: `Global`

#### `CinematicLaunchSequence.tsx`
* **Purpose**: Full-screen cinematic spaceship launch animation overlay.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `Confetti.tsx`
* **Purpose**: Canvas confetti celebration effect rendered upon quiz or mission completion.
* **Imported by**: `src/pages/MissionAccomplished.tsx`, `src/pages/QuizChallenge.tsx`, `src/pages/TruthOrBluff.tsx`
* **Classification**: `Global`

#### `InMissionSpaceEnvironment.tsx`
* **Purpose**: In-mission background 3D canvas rendering space environment.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `MissionProgress.tsx`
* **Purpose**: Mission step progress bar and milestone tracking indicator component.
* **Imported by**: `src/pages/QuizChallenge.tsx`, `src/pages/TruthOrBluff.tsx`
* **Classification**: `Global`

#### `SpaceshipDoorTransition.tsx`
* **Purpose**: Sci-fi sliding spaceship airlock door transition effect for screen navigation.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global`

#### `SplineScene.tsx`
* **Purpose**: Wrapper for embedding interactive 3D Spline scenes.
* **Imported by**: `src/components/VisualizationModal.tsx`
* **Classification**: `Global`

#### `StarFieldCanvas.tsx`
* **Purpose**: Dynamic HTML5 Canvas background rendering animated starfields.
* **Imported by**: `src/pages/LandingPage.tsx`, `src/pages/MissionLibrary.tsx`, `src/pages/MissionPlaceholder.tsx`, `src/pages/ModuleOverview.tsx`
* **Classification**: `Global`

#### `VisualizationModal.tsx`
* **Purpose**: Modal dialog component displaying interactive 3D visualization popups.
* **Imported by**: `src/pages/QuizChallenge.tsx`, `src/pages/TruthOrBluff.tsx`
* **Classification**: `Global`

---

### Folder: `src/course/`

**Purpose:**
Curriculum structure dividing missions and content across age/grade groups (group-a, group-b, group-c).

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/`

**Purpose:**
Group A (Grade 1-3) specific curriculum configurations, missions, and shared resources.

**Files in folder:**

#### `config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/config.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/`

**Purpose:**
Group A specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/mission-2-space-secrets/`

**Purpose:**
Directory container under `src/course/group-a/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/missions/mission-2-space-secrets/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/mission-3/`

**Purpose:**
Directory container under `src/course/group-a/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/missions/mission-3/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/mission-4/`

**Purpose:**
Directory container under `src/course/group-a/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/missions/mission-4/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/mission-5/`

**Purpose:**
Directory container under `src/course/group-a/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/missions/mission-5/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/stellar-voyage/`

**Purpose:**
Stellar Voyage mission stub structure under Group A.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-a/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-a/missions/stellar-voyage/activities/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/aira/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/animations/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/assets/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/completion/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/hooks/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/quiz/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/screens/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/missions/stellar-voyage/types/`

**Purpose:**
Directory container under `src/course/group-a/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/`

**Purpose:**
Shared component/hook placeholders for Group A missions.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/activities/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/aira/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/assets/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/completion/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/hooks/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/quiz/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-a/shared/types/`

**Purpose:**
Directory container under `src/course/group-a/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/`

**Purpose:**
Group B (Grade 4-6) specific curriculum configurations, missions, and shared resources.

**Files in folder:**

#### `config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/config.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/`

**Purpose:**
Group B specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/mission-2-space-tech-explained/`

**Purpose:**
Directory container under `src/course/group-b/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/missions/mission-2-space-tech-explained/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/mission-3/`

**Purpose:**
Directory container under `src/course/group-b/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/missions/mission-3/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/mission-4/`

**Purpose:**
Directory container under `src/course/group-b/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/missions/mission-4/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/mission-5/`

**Purpose:**
Directory container under `src/course/group-b/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/missions/mission-5/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/stellar-voyage/`

**Purpose:**
Stellar Voyage mission stub structure under Group B.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-b/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-b/missions/stellar-voyage/activities/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/aira/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/animations/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/assets/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/completion/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/hooks/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/quiz/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/screens/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/missions/stellar-voyage/types/`

**Purpose:**
Directory container under `src/course/group-b/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/`

**Purpose:**
Shared component/hook placeholders for Group B missions.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/activities/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/aira/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/assets/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/completion/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/hooks/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/quiz/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-b/shared/types/`

**Purpose:**
Directory container under `src/course/group-b/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/`

**Purpose:**
Group C (Grade 7-9) specific curriculum configurations, missions, and shared resources.

**Files in folder:**

#### `config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/config.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/`

**Purpose:**
Group C specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/mission-2-space-engineering/`

**Purpose:**
Directory container under `src/course/group-c/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/missions/mission-2-space-engineering/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/mission-3/`

**Purpose:**
Directory container under `src/course/group-c/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/missions/mission-3/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/mission-4/`

**Purpose:**
Directory container under `src/course/group-c/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/missions/mission-4/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/mission-5/`

**Purpose:**
Directory container under `src/course/group-c/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/index.ts`
* **Classification**: `Group-specific`

#### `mission.config.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/missions/mission-5/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/stellar-voyage/`

**Purpose:**
Stellar Voyage mission stub structure under Group C.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/course/group-c/index.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/course/group-c/missions/stellar-voyage/activities/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/aira/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/animations/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/assets/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/completion/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/hooks/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/quiz/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/screens/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/missions/stellar-voyage/types/`

**Purpose:**
Directory container under `src/course/group-c/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/`

**Purpose:**
Shared component/hook placeholders for Group C missions.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/activities/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/aira/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/assets/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/completion/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/hooks/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/quiz/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/truth-or-bluff/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/course/group-c/shared/types/`

**Purpose:**
Directory container under `src/course/group-c/shared/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/data/`

**Purpose:**
Static data declarations and curriculum configuration files.

**Files in folder:**

#### `curriculum.ts`
* **Purpose**: Full curriculum taxonomy detailing grade groups, modules, topics, and mission metadata.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/engine/`

**Purpose:**
Core runtime 3D engine, timeline controller, camera director, interaction manager, scene directors, and mission registries.

**Files in folder:**

#### `CameraDirector.ts`
* **Purpose**: Controls 3D R3F camera positions, focus targets, and smooth lerp transitions.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `GroupPathwayManager.ts`
* **Purpose**: Manages group pathway adaptations (Group A, B, C) and mission difficulty scaling.
* **Imported by**: `src/course/group-a/config.ts`, `src/course/group-b/config.ts`, `src/course/group-c/config.ts`, `src/engine/MissionRegistry.ts` (+3 more)
* **Classification**: `Global`

#### `InteractionManager.ts`
* **Purpose**: Manages 3D object hover/click interaction states and raycasting callbacks.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `MissionRegistry.ts`
* **Purpose**: Registry mapping mission IDs to mission configuration objects and entry components.
* **Imported by**: `src/pages/MissionLibrary.tsx`, `src/store/gameStore.ts`
* **Classification**: `Global`

#### `ObjectRegistry.ts`
* **Purpose**: Registry holding 3D object instances, locations, and metadata.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `PhysicsController.ts`
* **Purpose**: Physics calculations controller for orbital mechanics and particle simulations.
* **Imported by**: `src/missions/ISSMission/ISSObjects.tsx`
* **Classification**: `Global`

#### `StellarVoyageEngine.tsx`
* **Purpose**: Active 3D R3F canvas renderer and timeline controller for Stellar Voyage.
* **Imported by**: `src/components/VisualizationModal.tsx`
* **Classification**: `Global`

#### `TimelineEngine.ts`
* **Purpose**: Keyframe animation timeline driver for syncing 3D object motion with narration.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`, `src/missions/ISSMission/ISSScene.tsx`, `src/missions/ISSMission/ISSTimeline.ts`
* **Classification**: `Global`

---

### Folder: `src/engine/director/`

**Purpose:**
AI scene director systems for autonomous or guided environment transitions.

**Files in folder:**

#### `AISceneDirector.ts`
* **Purpose**: AI-driven scene director generating dynamic environment tweaks based on user interactions.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`, `src/graphics/environment/AIDirectedEnvironment.tsx`, `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx`
* **Classification**: `Global`

---

### Folder: `src/frontend/`

**Purpose:**
Reserved frontend layout, theme, navigation, and animation configuration folder.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/frontend/animations/`

**Purpose:**
Directory container under `src/frontend/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/frontend/layouts/`

**Purpose:**
Directory container under `src/frontend/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/frontend/navigation/`

**Purpose:**
Directory container under `src/frontend/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/frontend/themes/`

**Purpose:**
Directory container under `src/frontend/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/graphics/`

**Purpose:**
R3F / Three.js 3D rendering components, shaders, procedural space objects, atmospheres, and environmental canvases.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/graphics/earth/`

**Purpose:**
Modular planet earth renderers and atmosphere layers.

**Files in folder:**

#### `ModularEarth.tsx`
* **Purpose**: Interactive 3D Earth mesh with day/night texture layers and cloud atmospheres.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`, `src/missions/ISSMission/ISSScene.tsx`
* **Classification**: `Global`

---

### Folder: `src/graphics/effects/`

**Purpose:**
Post-processing visual effects.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/graphics/environment/`

**Purpose:**
3D space environment canvases, starfields, asteroid fields, and AI-directed environments.

**Files in folder:**

#### `AIDirectedEnvironment.tsx`
* **Purpose**: Dynamic space background responding to AI Scene Director environment parameters.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`, `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx`
* **Classification**: `Global`

#### `AsteroidField.tsx`
* **Purpose**: Instanced 3D mesh renderer scattering realistic asteroids in space.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`
* **Classification**: `Global`

#### `ImageInspired3DSpaceEnvironment.tsx`
* **Purpose**: Rich multi-layered 3D background with nebulae, distant planets, and dust particles.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `R3FQuizEnvironmentCanvas.tsx`
* **Purpose**: Dedicated 3D space canvas for interactive quiz activities.
* **Imported by**: `src/pages/IntroductionPage.tsx`, `src/pages/MissionAccomplished.tsx`, `src/pages/QuizChallenge.tsx`, `src/pages/TruthOrBluff.tsx`
* **Classification**: `Global`

#### `RichStarfield.tsx`
* **Purpose**: High-density 3D star field mesh component with depth sorting.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`
* **Classification**: `Global`

#### `SaturnRingsMesh.tsx`
* **Purpose**: Procedural ring geometry mesh for planetary ring rendering.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`
* **Classification**: `Global`

#### `StarfieldLayer.tsx`
* **Purpose**: Lightweight starfield particle layer.
* **Imported by**: `src/missions/ISSMission/ISSScene.tsx`
* **Classification**: `Global`

---

### Folder: `src/graphics/materials/`

**Purpose:**
Custom Three.js material definitions.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/graphics/procedural/`

**Purpose:**
Procedurally generated 3D meshes (nebula, aurora, black hole, holographic companion).

**Files in folder:**

#### `HolographicAIRACompanion.tsx`
* **Purpose**: 3D holographic floating avatar mesh for AIRA in 3D space.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/graphics/procedural/aurora/`

**Purpose:**
Procedural aurora wave mesh shader renderer.

**Files in folder:**

#### `ProceduralAurora.tsx`
* **Purpose**: Volumetric procedural aurora wave animation shader mesh.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`
* **Classification**: `Global`

---

### Folder: `src/graphics/procedural/blackhole/`

**Purpose:**
Procedural gravitational lensing black hole renderer.

**Files in folder:**

#### `ProceduralBlackHole.tsx`
* **Purpose**: Procedural black hole mesh featuring gravitational lensing distortion shader.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/graphics/procedural/nebula/`

**Purpose:**
Procedural volumetric nebula renderer.

**Files in folder:**

#### `ProceduralNebula.tsx`
* **Purpose**: Volumetric procedural nebula mesh with customizable color gradients.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`
* **Classification**: `Global`

---

### Folder: `src/graphics/shaders/`

**Purpose:**
Custom GLSL shaders for atmospheric scattering and visual effects.

**Files in folder:**

#### `AtmosphereShader.ts`
* **Purpose**: Custom GLSL shader material for Earth Rayleigh scattering atmospheric glow.
* **Imported by**: `src/graphics/earth/ModularEarth.tsx`
* **Classification**: `Global`

---

### Folder: `src/missions/`

**Purpose:**
Mission implementations directory containing mission-specific logic and component trees.

**Files in folder:**

#### `types.ts`
* **Purpose**: Core TypeScript interfaces for mission structures, steps, quizzes, and user progress.
* **Imported by**: `src/components/VisualizationModal.tsx`, `src/course/group-a/index.ts`, `src/course/group-a/missions/mission-2-space-secrets/index.ts`, `src/course/group-a/missions/mission-2-space-secrets/mission.config.ts` (+34 more)
* **Classification**: `Global`

---

### Folder: `src/missions/ISSMission/`

**Purpose:**
International Space Station (ISS) mission 3D scene and timeline prototype.

**Files in folder:**

#### `ISSObjects.tsx`
* **Purpose**: 3D model components for the International Space Station modules and solar panels.
* **Imported by**: `src/graphics/environment/AIDirectedEnvironment.tsx`, `src/missions/ISSMission/ISSScene.tsx`
* **Classification**: `Mission-specific`

#### `ISSScene.tsx`
* **Purpose**: R3F Canvas scene component for ISS mission experience.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

#### `ISSTimeline.ts`
* **Purpose**: Timeline keyframes and camera waypoints for ISS exploration.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`, `src/missions/ISSMission/ISSScene.tsx`
* **Classification**: `Mission-specific`

---

### Folder: `src/missions/stellar-voyage/`

**Purpose:**
Active core Stellar Voyage mission codebase housing screens, activities, quizzes, AIRA dialogs, and hooks.

**Files in folder:**

#### `index.ts`
* **Purpose**: Main entry point component for Stellar Voyage mission experience.
* **Imported by**: `src/course/group-a/missions/stellar-voyage/index.ts`, `src/course/group-b/missions/stellar-voyage/index.ts`, `src/course/group-c/missions/stellar-voyage/index.ts`, `src/engine/MissionRegistry.ts` (+3 more)
* **Classification**: `Mission-specific`

---

### Folder: `src/missions/stellar-voyage/activities/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/aira/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/animations/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/assets/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/completion/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/hooks/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/quiz/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/screens/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/truth-or-bluff/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/missions/stellar-voyage/types/`

**Purpose:**
Directory container under `src/missions/stellar-voyage/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/modules/`

**Purpose:**
Duplicated group mission wrapper module exports (group-a, group-b, group-c).

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/modules/group-a/`

**Purpose:**
Directory container under `src/modules/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/engine/GroupPathwayManager.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/modules/group-a/missions/`

**Purpose:**
Directory container under `src/modules/group-a/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/modules/group-a/missions/stellar-voyage/`

**Purpose:**
Directory container under `src/modules/group-a/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/modules/group-b/`

**Purpose:**
Directory container under `src/modules/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/engine/GroupPathwayManager.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/modules/group-b/missions/`

**Purpose:**
Directory container under `src/modules/group-b/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/modules/group-b/missions/stellar-voyage/`

**Purpose:**
Directory container under `src/modules/group-b/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/modules/group-c/`

**Purpose:**
Directory container under `src/modules/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: `src/engine/GroupPathwayManager.ts`
* **Classification**: `Group-specific`

---

### Folder: `src/modules/group-c/missions/`

**Purpose:**
Directory container under `src/modules/group-c/`.

*No files directly in this folder (Empty or Subdirectory container).*

---

### Folder: `src/modules/group-c/missions/stellar-voyage/`

**Purpose:**
Directory container under `src/modules/group-c/missions/`.

**Files in folder:**

#### `index.ts`
* **Purpose**: Component / Config file.
* **Imported by**: None (Not directly imported)
* **Classification**: `Unused`

---

### Folder: `src/overlay/`

**Purpose:**
Head-Up Display (HUD) overlays and debug engine controls.

**Files in folder:**

#### `EngineControls.tsx`
* **Purpose**: Floating developer overlay panel controlling timeline playback and camera angles.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`
* **Classification**: `Global`

#### `OrbitCounterHUD.tsx`
* **Purpose**: In-game HUD overlay tracking orbital speed, altitude, and current objective.
* **Imported by**: `src/engine/StellarVoyageEngine.tsx`
* **Classification**: `Global`

---

### Folder: `src/pages/`

**Purpose:**
Application page views (Landing Page, Mission Library, Module Overview, Quizzes, Accomplishments).

**Files in folder:**

#### `IntroductionPage.tsx`
* **Purpose**: Mission story intro page rendering narrative briefings before launch.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `LandingPage.tsx`
* **Purpose**: Main Stellar X platform landing page featuring hero section, module explorer, and quick start CTA.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `MissionAccomplished.tsx`
* **Purpose**: Mission completion celebration screen displaying badges, XP score, and recap.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `MissionLibrary.tsx`
* **Purpose**: Catalog page listing available missions filtered by grade group and topic.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `MissionPlaceholder.tsx`
* **Purpose**: Fallback placeholder view for upcoming/unimplemented missions.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `ModuleOverview.tsx`
* **Purpose**: Module overview page showing module roadmap, lessons, and progress metrics.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `QuizChallenge.tsx`
* **Purpose**: Interactive multiple-choice quiz page with 3D space background and score tracking.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

#### `TruthOrBluff.tsx`
* **Purpose**: Interactive True/False card flip challenge page.
* **Imported by**: `src/App.tsx`
* **Classification**: `Global / Frontend Page`

---

### Folder: `src/store/`

**Purpose:**
Zustand global game state store.

**Files in folder:**

#### `gameStore.ts`
* **Purpose**: Central Zustand state store managing active mission, current step, score, XP, user profile, and sound settings.
* **Imported by**: `src/App.tsx`, `src/components/AIRAAssistant.tsx`, `src/components/MissionProgress.tsx`, `src/pages/IntroductionPage.tsx` (+7 more)
* **Classification**: `Global`

---

### Folder: `src/utils/`

**Purpose:**
Utility helpers for audio playback and Spline model registries.

**Files in folder:**

#### `audio.ts`
* **Purpose**: Web Audio API sound synthesis utility generating space sound effects and click feedback.
* **Imported by**: `src/components/MissionProgress.tsx`, `src/components/VisualizationModal.tsx`, `src/pages/MissionAccomplished.tsx`, `src/pages/QuizChallenge.tsx` (+1 more)
* **Classification**: `Global`

#### `splineRegistry.ts`
* **Purpose**: Registry mapping Spline 3D scene URLs to asset keys.
* **Imported by**: `src/components/VisualizationModal.tsx`
* **Classification**: `Global`

---

## 3. Dependency Report for Major Files

Below is the `File ↓ Imported By ↓ Imports` report for key architectural files.

### `src/App.tsx`

**Imported By:**
* `src/main.tsx`

**Imports:**
* `src/store/gameStore.ts`
* `src/pages/LandingPage.tsx`
* `src/pages/MissionLibrary.tsx`
* `src/pages/ModuleOverview.tsx`
* `src/pages/IntroductionPage.tsx`
* `src/pages/QuizChallenge.tsx`
* `src/pages/TruthOrBluff.tsx`
* `src/pages/MissionAccomplished.tsx`
* `src/pages/MissionPlaceholder.tsx`
* `src/components/SpaceshipDoorTransition.tsx`
* `src/index.css`

---

### `src/store/gameStore.ts`

**Imported By:**
* `src/App.tsx`
* `src/components/AIRAAssistant.tsx`
* `src/components/MissionProgress.tsx`
* `src/pages/IntroductionPage.tsx`
* `src/pages/LandingPage.tsx`
* `src/pages/MissionAccomplished.tsx`
* `src/pages/MissionLibrary.tsx`
* `src/pages/MissionPlaceholder.tsx`
* `src/pages/ModuleOverview.tsx`
* `src/pages/QuizChallenge.tsx`
* `src/pages/TruthOrBluff.tsx`

**Imports:**
* `src/engine/MissionRegistry.ts`
* `src/engine/GroupPathwayManager.ts`
* `src/missions/types.ts`

---

### `src/missions/types.ts`

**Imported By:**
* `src/components/VisualizationModal.tsx`
* `src/course/group-a/index.ts`
* `src/course/group-a/missions/mission-2-space-secrets/index.ts`
* `src/course/group-a/missions/mission-2-space-secrets/mission.config.ts`
* `src/course/group-a/missions/mission-3/index.ts`
* `src/course/group-a/missions/mission-3/mission.config.ts`
* `src/course/group-a/missions/mission-4/index.ts`
* `src/course/group-a/missions/mission-4/mission.config.ts`
* `src/course/group-a/missions/mission-5/index.ts`
* `src/course/group-a/missions/mission-5/mission.config.ts`
* `src/course/group-a/missions/stellar-voyage/index.ts`
* `src/course/group-b/index.ts`
* `src/course/group-b/missions/mission-2-space-tech-explained/index.ts`
* `src/course/group-b/missions/mission-2-space-tech-explained/mission.config.ts`
* `src/course/group-b/missions/mission-3/index.ts`
* `src/course/group-b/missions/mission-3/mission.config.ts`
* `src/course/group-b/missions/mission-4/index.ts`
* `src/course/group-b/missions/mission-4/mission.config.ts`
* `src/course/group-b/missions/mission-5/index.ts`
* `src/course/group-b/missions/mission-5/mission.config.ts`
* `src/course/group-b/missions/stellar-voyage/index.ts`
* `src/course/group-c/index.ts`
* `src/course/group-c/missions/mission-2-space-engineering/index.ts`
* `src/course/group-c/missions/mission-2-space-engineering/mission.config.ts`
* `src/course/group-c/missions/mission-3/index.ts`
* `src/course/group-c/missions/mission-3/mission.config.ts`
* `src/course/group-c/missions/mission-4/index.ts`
* `src/course/group-c/missions/mission-4/mission.config.ts`
* `src/course/group-c/missions/mission-5/index.ts`
* `src/course/group-c/missions/mission-5/mission.config.ts`
* `src/course/group-c/missions/stellar-voyage/index.ts`
* `src/engine/GroupPathwayManager.ts`
* `src/engine/MissionRegistry.ts`
* `src/missions/stellar-voyage/index.ts`
* `src/modules/group-a/index.ts`
* `src/modules/group-b/index.ts`
* `src/modules/group-c/index.ts`
* `src/store/gameStore.ts`

**Imports:**
* None (Leaf data / type definition)

---

### `src/engine/GroupPathwayManager.ts`

**Imported By:**
* `src/course/group-a/config.ts`
* `src/course/group-b/config.ts`
* `src/course/group-c/config.ts`
* `src/engine/MissionRegistry.ts`
* `src/pages/MissionAccomplished.tsx`
* `src/pages/MissionLibrary.tsx`
* `src/store/gameStore.ts`

**Imports:**
* `src/missions/types.ts`
* `src/modules/group-a/index.ts`
* `src/modules/group-b/index.ts`
* `src/modules/group-c/index.ts`

---

### `src/engine/StellarVoyageEngine.tsx`

**Imported By:**
* `src/components/VisualizationModal.tsx`

**Imports:**
* `src/engine/TimelineEngine.ts`
* `src/engine/director/AISceneDirector.ts`
* `src/graphics/environment/AIDirectedEnvironment.tsx`
* `src/missions/ISSMission/ISSTimeline.ts`
* `src/overlay/OrbitCounterHUD.tsx`
* `src/overlay/EngineControls.tsx`

---

### `src/engine/TimelineEngine.ts`

**Imported By:**
* `src/engine/StellarVoyageEngine.tsx`
* `src/missions/ISSMission/ISSScene.tsx`
* `src/missions/ISSMission/ISSTimeline.ts`

**Imports:**
* None (Leaf data / type definition)

---

### `src/engine/MissionRegistry.ts`

**Imported By:**
* `src/pages/MissionLibrary.tsx`
* `src/store/gameStore.ts`

**Imports:**
* `src/missions/types.ts`
* `src/engine/GroupPathwayManager.ts`
* `src/missions/stellar-voyage/index.ts`

---

### `src/components/AIRAAssistant.tsx`

**Imported By:**
* `src/pages/IntroductionPage.tsx`
* `src/pages/LandingPage.tsx`
* `src/pages/MissionAccomplished.tsx`
* `src/pages/MissionLibrary.tsx`
* `src/pages/MissionPlaceholder.tsx`
* `src/pages/ModuleOverview.tsx`
* `src/pages/QuizChallenge.tsx`
* `src/pages/TruthOrBluff.tsx`

**Imports:**
* `src/store/gameStore.ts`

---

### `src/components/StarFieldCanvas.tsx`

**Imported By:**
* `src/pages/LandingPage.tsx`
* `src/pages/MissionLibrary.tsx`
* `src/pages/MissionPlaceholder.tsx`
* `src/pages/ModuleOverview.tsx`

**Imports:**
* None (Leaf data / type definition)

---

### `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx`

**Imported By:**
* `src/pages/IntroductionPage.tsx`
* `src/pages/MissionAccomplished.tsx`
* `src/pages/QuizChallenge.tsx`
* `src/pages/TruthOrBluff.tsx`

**Imports:**
* `src/engine/director/AISceneDirector.ts`
* `src/graphics/environment/AIDirectedEnvironment.tsx`

---

### `src/missions/stellar-voyage/index.ts`

**Imported By:**
* `src/course/group-a/missions/stellar-voyage/index.ts`
* `src/course/group-b/missions/stellar-voyage/index.ts`
* `src/course/group-c/missions/stellar-voyage/index.ts`
* `src/engine/MissionRegistry.ts`
* `src/modules/group-a/index.ts`
* `src/modules/group-b/index.ts`
* `src/modules/group-c/index.ts`

**Imports:**
* `src/missions/types.ts`

---

### `src/pages/LandingPage.tsx`

**Imported By:**
* `src/App.tsx`

**Imports:**
* `src/store/gameStore.ts`
* `src/components/StarFieldCanvas.tsx`
* `src/components/AIRAAssistant.tsx`

---

### `src/pages/MissionLibrary.tsx`

**Imported By:**
* `src/App.tsx`

**Imports:**
* `src/store/gameStore.ts`
* `src/components/StarFieldCanvas.tsx`
* `src/components/AIRAAssistant.tsx`
* `src/engine/MissionRegistry.ts`
* `src/engine/GroupPathwayManager.ts`

---

### `src/pages/QuizChallenge.tsx`

**Imported By:**
* `src/App.tsx`

**Imports:**
* `src/store/gameStore.ts`
* `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx`
* `src/components/AIRAAssistant.tsx`
* `src/components/MissionProgress.tsx`
* `src/components/VisualizationModal.tsx`
* `src/components/Confetti.tsx`
* `src/utils/audio.ts`

---

## 4. Duplicate Analysis

### Duplicate Folders
1. `src/course/group-a/missions/stellar-voyage` vs `src/course/group-b/missions/stellar-voyage` vs `src/course/group-c/missions/stellar-voyage` vs `src/missions/stellar-voyage` vs `src/modules/group-a/missions/stellar-voyage` vs `src/modules/group-b/missions/stellar-voyage` vs `src/modules/group-c/missions/stellar-voyage`.
   * **Analysis**: Stellar Voyage mission directories exist in 7 separate folder trees. 6 of them are completely empty or contain identical single-line `index.ts` re-export stubs.
2. `src/course/group-a/shared` vs `src/course/group-b/shared` vs `src/course/group-c/shared`.
   * **Analysis**: Triplicated empty group shared folders containing empty `types/`, `quiz/`, `truth-or-bluff/`, `completion/`, `screens/`, `hooks/`, `activities/`, `assets/`, `aira/`.

### Duplicate Logic & Mission Configurations
1. `src/course/group-a/config.ts` vs `src/course/group-b/config.ts` vs `src/course/group-c/config.ts`: Almost identical group config schemas.
2. Mission config stubs in `src/course/group-*/missions/mission-*/mission.config.ts`: Duplicate placeholder config definitions for unbuilt missions.

### Duplicate Components & Visual Environs
1. `src/components/StarFieldCanvas.tsx` vs `src/graphics/environment/RichStarfield.tsx` vs `src/graphics/environment/StarfieldLayer.tsx`: Three separate starfield canvas implementations.
2. `src/components/InMissionSpaceEnvironment.tsx` vs `src/graphics/environment/ImageInspired3DSpaceEnvironment.tsx`: Dual 3D space environment rendering components.

---

## 5. Empty Folder Report

The following folders contain either **0 files**, **only subdirectories**, or **only index.ts stubs**:

* `src/aira/` — *Completely empty directory*
* `src/audio/` — *Completely empty directory*
* `src/course/` — *Container folder (holds only subdirectories)*
* `src/course/group-a/missions/` — *Container folder (holds only subdirectories)*
* `src/course/group-a/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/course/group-a/missions/stellar-voyage/activities/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/aira/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/animations/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/assets/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/completion/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/hooks/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/quiz/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/screens/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-a/missions/stellar-voyage/types/` — *Completely empty directory*
* `src/course/group-a/shared/` — *Container folder (holds only subdirectories)*
* `src/course/group-a/shared/activities/` — *Completely empty directory*
* `src/course/group-a/shared/aira/` — *Completely empty directory*
* `src/course/group-a/shared/assets/` — *Completely empty directory*
* `src/course/group-a/shared/completion/` — *Completely empty directory*
* `src/course/group-a/shared/hooks/` — *Completely empty directory*
* `src/course/group-a/shared/quiz/` — *Completely empty directory*
* `src/course/group-a/shared/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-a/shared/types/` — *Completely empty directory*
* `src/course/group-b/missions/` — *Container folder (holds only subdirectories)*
* `src/course/group-b/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/course/group-b/missions/stellar-voyage/activities/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/aira/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/animations/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/assets/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/completion/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/hooks/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/quiz/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/screens/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-b/missions/stellar-voyage/types/` — *Completely empty directory*
* `src/course/group-b/shared/` — *Container folder (holds only subdirectories)*
* `src/course/group-b/shared/activities/` — *Completely empty directory*
* `src/course/group-b/shared/aira/` — *Completely empty directory*
* `src/course/group-b/shared/assets/` — *Completely empty directory*
* `src/course/group-b/shared/completion/` — *Completely empty directory*
* `src/course/group-b/shared/hooks/` — *Completely empty directory*
* `src/course/group-b/shared/quiz/` — *Completely empty directory*
* `src/course/group-b/shared/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-b/shared/types/` — *Completely empty directory*
* `src/course/group-c/missions/` — *Container folder (holds only subdirectories)*
* `src/course/group-c/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/course/group-c/missions/stellar-voyage/activities/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/aira/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/animations/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/assets/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/completion/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/hooks/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/quiz/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/screens/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-c/missions/stellar-voyage/types/` — *Completely empty directory*
* `src/course/group-c/shared/` — *Container folder (holds only subdirectories)*
* `src/course/group-c/shared/activities/` — *Completely empty directory*
* `src/course/group-c/shared/aira/` — *Completely empty directory*
* `src/course/group-c/shared/assets/` — *Completely empty directory*
* `src/course/group-c/shared/completion/` — *Completely empty directory*
* `src/course/group-c/shared/hooks/` — *Completely empty directory*
* `src/course/group-c/shared/quiz/` — *Completely empty directory*
* `src/course/group-c/shared/truth-or-bluff/` — *Completely empty directory*
* `src/course/group-c/shared/types/` — *Completely empty directory*
* `src/frontend/` — *Container folder (holds only subdirectories)*
* `src/frontend/animations/` — *Completely empty directory*
* `src/frontend/layouts/` — *Completely empty directory*
* `src/frontend/navigation/` — *Completely empty directory*
* `src/frontend/themes/` — *Completely empty directory*
* `src/graphics/` — *Container folder (holds only subdirectories)*
* `src/graphics/effects/` — *Completely empty directory*
* `src/graphics/materials/` — *Completely empty directory*
* `src/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/missions/stellar-voyage/activities/` — *Completely empty directory*
* `src/missions/stellar-voyage/aira/` — *Completely empty directory*
* `src/missions/stellar-voyage/animations/` — *Completely empty directory*
* `src/missions/stellar-voyage/assets/` — *Completely empty directory*
* `src/missions/stellar-voyage/completion/` — *Completely empty directory*
* `src/missions/stellar-voyage/hooks/` — *Completely empty directory*
* `src/missions/stellar-voyage/quiz/` — *Completely empty directory*
* `src/missions/stellar-voyage/screens/` — *Completely empty directory*
* `src/missions/stellar-voyage/truth-or-bluff/` — *Completely empty directory*
* `src/missions/stellar-voyage/types/` — *Completely empty directory*
* `src/modules/` — *Container folder (holds only subdirectories)*
* `src/modules/group-a/` — *Contains only a re-export index.ts stub*
* `src/modules/group-a/missions/` — *Container folder (holds only subdirectories)*
* `src/modules/group-a/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/modules/group-b/` — *Contains only a re-export index.ts stub*
* `src/modules/group-b/missions/` — *Container folder (holds only subdirectories)*
* `src/modules/group-b/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*
* `src/modules/group-c/` — *Contains only a re-export index.ts stub*
* `src/modules/group-c/missions/` — *Container folder (holds only subdirectories)*
* `src/modules/group-c/missions/stellar-voyage/` — *Contains only a re-export index.ts stub*

---

## 6. Mission Ownership Report (Stellar Voyage)

Below is the ownership breakdown of everything belonging to **Stellar Voyage** currently scattered across the repo:

| Asset / Component | Current Location | Suggested Mission Ownership | Status |
| :--- | :--- | :--- | :--- |
| `StellarVoyageEngine.tsx` | `src/engine/StellarVoyageEngine.tsx` | `src/missions/stellar-voyage/engine/StellarVoyageEngine.tsx` | Currently in global engine |
| `index.ts` | `src/missions/stellar-voyage/index.ts` | `src/missions/stellar-voyage/index.ts` | Correct location |
| Group A Stellar Voyage Stub | `src/course/group-a/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |
| Group B Stellar Voyage Stub | `src/course/group-b/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |
| Group C Stellar Voyage Stub | `src/course/group-c/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |
| Module Group A Mission Export | `src/modules/group-a/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |
| Module Group B Mission Export | `src/modules/group-b/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |
| Module Group C Mission Export | `src/modules/group-c/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |

---

## 7. Reusable vs Mission-Specific Report

| Folder | Classification | Rationale |
| :--- | :--- | :--- |
| `src/components/` | Reusable Frontend | Shared UI controls, buttons, modals, audio triggers, confetti, and space background canvases. |
| `src/pages/` | Reusable Frontend | Core routing page views (Landing Page, Mission Library, Quizzes, Accomplishment). |
| `src/engine/` | Reusable Engine | Generic 3D keyframe timeline, camera director, object registry, and group pathway manager. *(Note: StellarVoyageEngine is currently placed here)* |
| `src/graphics/` | Reusable Engine | Generic R3F 3D visual graphics, shaders (atmosphere), Earth mesh, procedural nebula/blackhole/aurora, starfields. |
| `src/store/` | Reusable Frontend / Engine | Global Zustand game state manager (`gameStore.ts`). |
| `src/utils/` | Reusable Engine | Web Audio synthesizer and Spline 3D registry. |
| `src/data/` | Reusable Frontend | Curriculum taxonomy and grade group definitions. |
| `src/missions/stellar-voyage/` | Mission Specific | Active Stellar Voyage mission experience. |
| `src/missions/ISSMission/` | Mission Specific | International Space Station 3D mission prototype. |
| `src/course/group-a/` | Group Specific | Grade 1-3 specific curriculum pathway configs & mission stubs. |
| `src/course/group-b/` | Group Specific | Grade 4-6 specific curriculum pathway configs & mission stubs. |
| `src/course/group-c/` | Group Specific | Grade 7-9 specific curriculum pathway configs & mission stubs. |
| `src/modules/` | Unknown / Legacy | Redundant proxy export folders wrapping `course/group-*/missions/`. |
| `src/frontend/` | Unknown / Empty | Completely empty directory structure with empty subfolders (`navigation`, `layouts`, `themes`, `animations`). |
| `src/audio/` | Unknown / Empty | Completely empty asset folder. |
| `src/aira/` | Unknown / Empty | Completely empty avatar folder. |

---

## 8. Import Heatmap (Top 20 Most Imported Files)

| Rank | File Path | Direct Imports | Recommended Architectural Target |
| :---: | :--- | :---: | :--- |
| 1 | `src/missions/types.ts` | 38 | `src/core/types/mission.ts` (Global Shared Types) |
| 2 | `src/store/gameStore.ts` | 11 | `src/core/store/gameStore.ts` (Global Store) |
| 3 | `src/components/AIRAAssistant.tsx` | 8 | `src/frontend/components/AIRAAssistant.tsx` (Shared UI) |
| 4 | `src/missions/stellar-voyage/index.ts` | 7 | `src/missions/stellar-voyage/index.ts` (Mission Core) |
| 5 | `src/engine/GroupPathwayManager.ts` | 7 | `src/engine/pathway/GroupPathwayManager.ts` (Engine Pathway) |
| 6 | `src/utils/audio.ts` | 5 | `src/core/utils/audio.ts` (Shared Utility) |
| 7 | `src/components/StarFieldCanvas.tsx` | 4 | `src/frontend/components/StarFieldCanvas.tsx` (Shared Visual) |
| 8 | `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx` | 4 | `src/graphics/environment/R3FQuizEnvironmentCanvas.tsx` (Graphics) |
| 9 | `src/components/Confetti.tsx` | 3 | `src/frontend/components/Confetti.tsx` (Shared UI) |
| 10 | `src/engine/TimelineEngine.ts` | 3 | `src/engine/timeline/TimelineEngine.ts` (Engine Core) |
| 11 | `src/engine/director/AISceneDirector.ts` | 3 | `src/engine/director/AISceneDirector.ts` (Engine Director) |
| 12 | `src/missions/ISSMission/ISSObjects.tsx` | 2 | `src/missions/iss-mission/ISSObjects.tsx` (Mission ISS) |
| 13 | `src/missions/ISSMission/ISSTimeline.ts` | 2 | `src/missions/iss-mission/ISSTimeline.ts` (Mission ISS) |
| 14 | `src/components/MissionProgress.tsx` | 2 | `src/frontend/components/MissionProgress.tsx` (Shared UI) |
| 15 | `src/components/VisualizationModal.tsx` | 2 | `src/frontend/components/VisualizationModal.tsx` (Shared UI) |
| 16 | `src/graphics/earth/ModularEarth.tsx` | 2 | `src/graphics/3d/ModularEarth.tsx` (Graphics 3D) |
| 17 | `src/graphics/environment/AIDirectedEnvironment.tsx` | 2 | `src/graphics/environment/AIDirectedEnvironment.tsx` (Graphics Env) |
| 18 | `src/engine/MissionRegistry.ts` | 2 | `src/engine/registry/MissionRegistry.ts` (Engine Registry) |
| 19 | `src/App.tsx` | 1 | `src/App.tsx` (Root Component) |
| 20 | `src/index.css` | 1 | `src/index.css` (Root Styles) |

---

## 9. Final Report & Recommendations

### Current Architecture Summary
The application currently operates as a hybrid Vite + React + Three.js (R3F) interactive space learning platform. However, the directory structure displays heavy fragmentation across 4 parallel organizational systems:
1. Global `src/components`, `src/engine`, `src/graphics`, `src/pages`.
2. Group-based curriculum trees in `src/course/group-a`, `group-b`, `group-c`.
3. Module wrapper proxy exports in `src/modules/group-a`, `group-b`, `group-c`.
4. Direct mission trees in `src/missions/stellar-voyage` and `src/missions/ISSMission`.

### Major Problems Found
1. **Massive Folder Redundancy & Deep Nesting**: 87 out of 129 directories under `src/` are empty containers or hold only single-line re-export files (`index.ts`).
2. **Scattered Stellar Voyage Logic**: Mission-specific rendering engines (`StellarVoyageEngine.tsx`) sit in global `src/engine/`, while mission screens sit in `src/missions/stellar-voyage/`, and group stubs sit in `src/course/group-*/`.
3. **Parallel Empty Framework Trees**: `src/frontend/` exists with empty subdirectories (`layouts/`, `themes/`, `navigation/`, `animations/`), while actual frontend components sit in root `src/components/` and `src/pages/`.
4. **Triple Asset & Environment Duplication**: Starfields and 3D space environments are duplicated across `src/components/` and `src/graphics/environment/`.

### Potential Merge Conflict & Refactoring Risk Areas
1. **`src/missions/types.ts`**: Imported by 38 files across the entire repo. Any structural change here will affect all mission pages and components.
2. **`src/store/gameStore.ts`**: Imported by 11 files. State schema changes will impact all mission activities and navigation controls.
3. **`src/engine/GroupPathwayManager.ts`**: Deeply referenced by both engine and course configs. Requires careful path alias update during restructure.

---

> **End of Audit Report.** Ready for architecture review and restructure planning.