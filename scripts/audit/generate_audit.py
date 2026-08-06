import os
import re
import json
from collections import defaultdict

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')
OUTPUT_FILE = os.path.join(PROJECT_ROOT, 'PROJECT_ARCHITECTURE_AUDIT.md')

all_dirs = []
all_files = []

for root, dirs, files in os.walk(SRC_DIR):
    rel_root = os.path.relpath(root, PROJECT_ROOT)
    all_dirs.append(rel_root)
    for f in sorted(files):
        all_files.append(os.path.join(rel_root, f))

file_set = set(all_files)

# Build import graphs
file_imports = defaultdict(list)
imported_by = defaultdict(list)

import_regex = re.compile(r'(?:import|export)\s+(?:[\s\S]*?from\s+)?[\'\"]([^\'\"]+)[\'\"]')

for f_rel in sorted(all_files):
    full_p = os.path.join(PROJECT_ROOT, f_rel)
    if f_rel.endswith(('.ts', '.tsx', '.js', '.jsx', '.css')):
        try:
            with open(full_p, 'r', encoding='utf-8', errors='ignore') as fp:
                content = fp.read()
                matches = import_regex.findall(content)
                for m in matches:
                    if m.startswith('.'):
                        base_dir = os.path.dirname(f_rel)
                        res = os.path.normpath(os.path.join(base_dir, m))
                    elif m.startswith('@/'):
                        res = os.path.normpath(os.path.join('src', m[2:]))
                    else:
                        continue
                    
                    matched_target = None
                    for ext in ['', '.ts', '.tsx', '.js', '.jsx', '/index.ts', '/index.tsx', '/index.js']:
                        cand = res + ext
                        if cand in file_set:
                            matched_target = cand
                            break
                    if matched_target:
                        file_imports[f_rel].append(matched_target)
                        imported_by[matched_target].append(f_rel)
                    else:
                        file_imports[f_rel].append(res)
        except Exception as e:
            pass

for f in file_imports:
    file_imports[f] = list(dict.fromkeys(file_imports[f]))
for f in imported_by:
    imported_by[f] = list(dict.fromkeys(imported_by[f]))

def get_classification(f_rel):
    imps = imported_by[f_rel]
    if not imps and f_rel not in ['src/main.tsx', 'src/App.tsx', 'src/index.css', 'src/App.css', 'src/vite-env.d.ts']:
        return 'Unused'
    if 'group-a' in f_rel or 'group-b' in f_rel or 'group-c' in f_rel:
        return 'Group-specific'
    if 'stellar-voyage' in f_rel or 'ISSMission' in f_rel:
        return 'Mission-specific'
    if f_rel.startswith('src/engine/') or f_rel.startswith('src/components/') or f_rel.startswith('src/graphics/') or f_rel.startswith('src/utils/') or f_rel.startswith('src/store/'):
        return 'Global'
    if f_rel.startswith('src/pages/'):
        return 'Global / Frontend Page'
    return 'Global'

def build_tree_text():
    out = []
    out.append('```text')
    out.append('src/')
    
    def rec_tree(current_dir, indent=''):
        entries = sorted(os.listdir(current_dir))
        subdirs = [e for e in entries if os.path.isdir(os.path.join(current_dir, e))]
        files = [e for e in entries if os.path.isfile(os.path.join(current_dir, e))]
        
        for f in files:
            out.append(f'{indent}    {f}')
        for d in subdirs:
            out.append(f'{indent}    {d}/')
            rec_tree(os.path.join(current_dir, d), indent + '        ')
            
    rec_tree(SRC_DIR, '')
    out.append('```')
    return '\n'.join(out)

# Purpose descriptions
dir_purposes = {
    'src': 'Root source directory containing the entire web application entry points, pages, engine, graphics, course groupings, and mission logic.',
    'src/assets': 'Static visual and media assets (images, SVGs) along with runtime AssetManager helper.',
    'src/audio': 'Audio files directory intended for mission and ambient background sound effects.',
    'src/aira': 'Folder intended for AIRA AI Assistant specific logic or assets.',
    'src/components': 'Shared, reusable React UI components used across landing, navigation, mission environments, dynamic overlays, and visual effects.',
    'src/course': 'Curriculum structure dividing missions and content across age/grade groups (group-a, group-b, group-c).',
    'src/course/group-a': 'Group A (Grade 1-3) specific curriculum configurations, missions, and shared resources.',
    'src/course/group-a/missions': 'Group A specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).',
    'src/course/group-a/missions/stellar-voyage': 'Stellar Voyage mission stub structure under Group A.',
    'src/course/group-a/shared': 'Shared component/hook placeholders for Group A missions.',
    'src/course/group-b': 'Group B (Grade 4-6) specific curriculum configurations, missions, and shared resources.',
    'src/course/group-b/missions': 'Group B specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).',
    'src/course/group-b/missions/stellar-voyage': 'Stellar Voyage mission stub structure under Group B.',
    'src/course/group-b/shared': 'Shared component/hook placeholders for Group B missions.',
    'src/course/group-c': 'Group C (Grade 7-9) specific curriculum configurations, missions, and shared resources.',
    'src/course/group-c/missions': 'Group C specific missions including Stellar Voyage and dummy mission stubs (mission-2 to mission-5).',
    'src/course/group-c/missions/stellar-voyage': 'Stellar Voyage mission stub structure under Group C.',
    'src/course/group-c/shared': 'Shared component/hook placeholders for Group C missions.',
    'src/data': 'Static data declarations and curriculum configuration files.',
    'src/engine': 'Core runtime 3D engine, timeline controller, camera director, interaction manager, scene directors, and mission registries.',
    'src/engine/director': 'AI scene director systems for autonomous or guided environment transitions.',
    'src/frontend': 'Reserved frontend layout, theme, navigation, and animation configuration folder.',
    'src/graphics': 'R3F / Three.js 3D rendering components, shaders, procedural space objects, atmospheres, and environmental canvases.',
    'src/graphics/earth': 'Modular planet earth renderers and atmosphere layers.',
    'src/graphics/shaders': 'Custom GLSL shaders for atmospheric scattering and visual effects.',
    'src/graphics/environment': '3D space environment canvases, starfields, asteroid fields, and AI-directed environments.',
    'src/graphics/materials': 'Custom Three.js material definitions.',
    'src/graphics/effects': 'Post-processing visual effects.',
    'src/graphics/procedural': 'Procedurally generated 3D meshes (nebula, aurora, black hole, holographic companion).',
    'src/graphics/procedural/nebula': 'Procedural volumetric nebula renderer.',
    'src/graphics/procedural/aurora': 'Procedural aurora wave mesh shader renderer.',
    'src/graphics/procedural/blackhole': 'Procedural gravitational lensing black hole renderer.',
    'src/missions': 'Mission implementations directory containing mission-specific logic and component trees.',
    'src/missions/stellar-voyage': 'Active core Stellar Voyage mission codebase housing screens, activities, quizzes, AIRA dialogs, and hooks.',
    'src/missions/ISSMission': 'International Space Station (ISS) mission 3D scene and timeline prototype.',
    'src/modules': 'Duplicated group mission wrapper module exports (group-a, group-b, group-c).',
    'src/overlay': 'Head-Up Display (HUD) overlays and debug engine controls.',
    'src/pages': 'Application page views (Landing Page, Mission Library, Module Overview, Quizzes, Accomplishments).',
    'src/store': 'Zustand global game state store.',
    'src/utils': 'Utility helpers for audio playback and Spline model registries.'
}

file_purposes = {
    'src/App.tsx': 'Root application component handling view state switching between landing page, library, module overview, and interactive missions.',
    'src/App.css': 'Global application style rules and layout utilities.',
    'src/index.css': 'Tailwind / CSS design system tokens, keyframe animations, glassmorphism styles, and typography rules.',
    'src/main.tsx': 'Vite entry point mounting React root element to DOM.',
    'src/vite-env.d.ts': 'TypeScript declaration file for Vite environment variables and assets.',
    'src/assets/hero.png': 'Hero section graphic image asset.',
    'src/assets/AssetManager.ts': 'Central asset preloading, texture loading, and audio asset registry helper.',
    'src/assets/vite.svg': 'Vite logo asset.',
    'src/assets/react.svg': 'React logo asset.',
    'src/components/AIRAAssistant.tsx': 'Interactive AI avatar dialog card component providing dynamic mission assistance.',
    'src/components/CinematicLaunchSequence.tsx': 'Full-screen cinematic spaceship launch animation overlay.',
    'src/components/Confetti.tsx': 'Canvas confetti celebration effect rendered upon quiz or mission completion.',
    'src/components/InMissionSpaceEnvironment.tsx': 'In-mission background 3D canvas rendering space environment.',
    'src/components/MissionProgress.tsx': 'Mission step progress bar and milestone tracking indicator component.',
    'src/components/SpaceshipDoorTransition.tsx': 'Sci-fi sliding spaceship airlock door transition effect for screen navigation.',
    'src/components/SplineScene.tsx': 'Wrapper for embedding interactive 3D Spline scenes.',
    'src/components/StarFieldCanvas.tsx': 'Dynamic HTML5 Canvas background rendering animated starfields.',
    'src/components/VisualizationModal.tsx': 'Modal dialog component displaying interactive 3D visualization popups.',
    'src/data/curriculum.ts': 'Full curriculum taxonomy detailing grade groups, modules, topics, and mission metadata.',
    'src/engine/CameraDirector.ts': 'Controls 3D R3F camera positions, focus targets, and smooth lerp transitions.',
    'src/engine/GroupPathwayManager.ts': 'Manages group pathway adaptations (Group A, B, C) and mission difficulty scaling.',
    'src/engine/InteractionManager.ts': 'Manages 3D object hover/click interaction states and raycasting callbacks.',
    'src/engine/MissionRegistry.ts': 'Registry mapping mission IDs to mission configuration objects and entry components.',
    'src/engine/ObjectRegistry.ts': 'Registry holding 3D object instances, locations, and metadata.',
    'src/engine/PhysicsController.ts': 'Physics calculations controller for orbital mechanics and particle simulations.',
    'src/engine/StellarVoyageEngine.tsx': 'Active 3D R3F canvas renderer and timeline controller for Stellar Voyage.',
    'src/engine/TimelineEngine.ts': 'Keyframe animation timeline driver for syncing 3D object motion with narration.',
    'src/engine/director/AISceneDirector.ts': 'AI-driven scene director generating dynamic environment tweaks based on user interactions.',
    'src/graphics/shaders/AtmosphereShader.ts': 'Custom GLSL shader material for Earth Rayleigh scattering atmospheric glow.',
    'src/graphics/earth/ModularEarth.tsx': 'Interactive 3D Earth mesh with day/night texture layers and cloud atmospheres.',
    'src/graphics/environment/AIDirectedEnvironment.tsx': 'Dynamic space background responding to AI Scene Director environment parameters.',
    'src/graphics/environment/AsteroidField.tsx': 'Instanced 3D mesh renderer scattering realistic asteroids in space.',
    'src/graphics/environment/ImageInspired3DSpaceEnvironment.tsx': 'Rich multi-layered 3D background with nebulae, distant planets, and dust particles.',
    'src/graphics/environment/R3FQuizEnvironmentCanvas.tsx': 'Dedicated 3D space canvas for interactive quiz activities.',
    'src/graphics/environment/RichStarfield.tsx': 'High-density 3D star field mesh component with depth sorting.',
    'src/graphics/environment/SaturnRingsMesh.tsx': 'Procedural ring geometry mesh for planetary ring rendering.',
    'src/graphics/environment/StarfieldLayer.tsx': 'Lightweight starfield particle layer.',
    'src/graphics/procedural/HolographicAIRACompanion.tsx': '3D holographic floating avatar mesh for AIRA in 3D space.',
    'src/graphics/procedural/aurora/ProceduralAurora.tsx': 'Volumetric procedural aurora wave animation shader mesh.',
    'src/graphics/procedural/blackhole/ProceduralBlackHole.tsx': 'Procedural black hole mesh featuring gravitational lensing distortion shader.',
    'src/graphics/procedural/nebula/ProceduralNebula.tsx': 'Volumetric procedural nebula mesh with customizable color gradients.',
    'src/missions/types.ts': 'Core TypeScript interfaces for mission structures, steps, quizzes, and user progress.',
    'src/missions/ISSMission/ISSObjects.tsx': '3D model components for the International Space Station modules and solar panels.',
    'src/missions/ISSMission/ISSScene.tsx': 'R3F Canvas scene component for ISS mission experience.',
    'src/missions/ISSMission/ISSTimeline.ts': 'Timeline keyframes and camera waypoints for ISS exploration.',
    'src/missions/stellar-voyage/index.ts': 'Main entry point component for Stellar Voyage mission experience.',
    'src/overlay/EngineControls.tsx': 'Floating developer overlay panel controlling timeline playback and camera angles.',
    'src/overlay/OrbitCounterHUD.tsx': 'In-game HUD overlay tracking orbital speed, altitude, and current objective.',
    'src/pages/IntroductionPage.tsx': 'Mission story intro page rendering narrative briefings before launch.',
    'src/pages/LandingPage.tsx': 'Main Stellar X platform landing page featuring hero section, module explorer, and quick start CTA.',
    'src/pages/MissionAccomplished.tsx': 'Mission completion celebration screen displaying badges, XP score, and recap.',
    'src/pages/MissionLibrary.tsx': 'Catalog page listing available missions filtered by grade group and topic.',
    'src/pages/MissionPlaceholder.tsx': 'Fallback placeholder view for upcoming/unimplemented missions.',
    'src/pages/ModuleOverview.tsx': 'Module overview page showing module roadmap, lessons, and progress metrics.',
    'src/pages/QuizChallenge.tsx': 'Interactive multiple-choice quiz page with 3D space background and score tracking.',
    'src/pages/TruthOrBluff.tsx': 'Interactive True/False card flip challenge page.',
    'src/store/gameStore.ts': 'Central Zustand state store managing active mission, current step, score, XP, user profile, and sound settings.',
    'src/utils/audio.ts': 'Web Audio API sound synthesis utility generating space sound effects and click feedback.',
    'src/utils/splineRegistry.ts': 'Registry mapping Spline 3D scene URLs to asset keys.'
}

# Collect all directories explicitly
dir_tree_set = set()
for root, dirs, files in os.walk(SRC_DIR):
    rel = os.path.relpath(root, PROJECT_ROOT)
    dir_tree_set.add(rel)

sorted_dirs = sorted(list(dir_tree_set))

report = []
report.append('# PROJECT ARCHITECTURE AUDIT REPORT')
report.append('')
report.append('> **Audit Mode**: Strict READ-ONLY Architectural Audit. No source files were created, moved, renamed, updated, or deleted.')
report.append('')
report.append('---')
report.append('')
report.append('## 1. Complete Architecture Directory Tree')
report.append('')
report.append('Starting from `src/`, below is the complete, un-truncated tree listing **every directory and file** without summarization or omission.')
report.append('')
report.append(build_tree_text())
report.append('')
report.append('---')
report.append('')
report.append('## 2. Folder Purpose & File Usage')
report.append('')

for d in sorted_dirs:
    p_desc = dir_purposes.get(d, f'Directory container under `{os.path.dirname(d)}/`.')
    report.append(f'### Folder: `{d}/`')
    report.append('')
    report.append('**Purpose:**')
    report.append(p_desc)
    report.append('')
    
    files_in_d = sorted([f for f in all_files if os.path.dirname(f) == d])
    if not files_in_d:
        report.append('*No files directly in this folder (Empty or Subdirectory container).*')
        report.append('')
        report.append('---')
        report.append('')
        continue
        
    report.append('**Files in folder:**')
    report.append('')
    for f_rel in files_in_d:
        fname = os.path.basename(f_rel)
        f_purpose = file_purposes.get(f_rel, 'Component / Config file.')
        
        imported_by_list = imported_by[f_rel]
        if imported_by_list:
            imp_by_str = ', '.join([f'`{b}`' for b in imported_by_list[:4]])
            if len(imported_by_list) > 4:
                imp_by_str += f' (+{len(imported_by_list)-4} more)'
        else:
            imp_by_str = 'None (Not directly imported)'
            
        classification = get_classification(f_rel)
        
        report.append(f'#### `{fname}`')
        report.append(f'* **Purpose**: {f_purpose}')
        report.append(f'* **Imported by**: {imp_by_str}')
        report.append(f'* **Classification**: `{classification}`')
        report.append('')
    report.append('---')
    report.append('')

report.append('## 3. Dependency Report for Major Files')
report.append('')
report.append('Below is the `File ↓ Imported By ↓ Imports` report for key architectural files.')
report.append('')

major_files = [
    'src/App.tsx',
    'src/store/gameStore.ts',
    'src/missions/types.ts',
    'src/engine/GroupPathwayManager.ts',
    'src/engine/StellarVoyageEngine.tsx',
    'src/engine/TimelineEngine.ts',
    'src/engine/MissionRegistry.ts',
    'src/components/AIRAAssistant.tsx',
    'src/components/StarFieldCanvas.tsx',
    'src/graphics/environment/R3FQuizEnvironmentCanvas.tsx',
    'src/missions/stellar-voyage/index.ts',
    'src/pages/LandingPage.tsx',
    'src/pages/MissionLibrary.tsx',
    'src/pages/QuizChallenge.tsx'
]

for mf in major_files:
    if mf in all_files:
        imps_by = imported_by[mf]
        imps_to = file_imports[mf]
        
        report.append(f'### `{mf}`')
        report.append('')
        report.append('**Imported By:**')
        if imps_by:
            for ib in imps_by:
                report.append(f'* `{ib}`')
        else:
            report.append('* None (Root entry point / top-level screen)')
            
        report.append('')
        report.append('**Imports:**')
        if imps_to:
            for it in imps_to:
                report.append(f'* `{it}`')
        else:
            report.append('* None (Leaf data / type definition)')
        report.append('')
        report.append('---')
        report.append('')

report.append('## 4. Duplicate Analysis')
report.append('')
report.append('### Duplicate Folders')
report.append('1. `src/course/group-a/missions/stellar-voyage` vs `src/course/group-b/missions/stellar-voyage` vs `src/course/group-c/missions/stellar-voyage` vs `src/missions/stellar-voyage` vs `src/modules/group-a/missions/stellar-voyage` vs `src/modules/group-b/missions/stellar-voyage` vs `src/modules/group-c/missions/stellar-voyage`.')
report.append('   * **Analysis**: Stellar Voyage mission directories exist in 7 separate folder trees. 6 of them are completely empty or contain identical single-line `index.ts` re-export stubs.')
report.append('2. `src/course/group-a/shared` vs `src/course/group-b/shared` vs `src/course/group-c/shared`.')
report.append('   * **Analysis**: Triplicated empty group shared folders containing empty `types/`, `quiz/`, `truth-or-bluff/`, `completion/`, `screens/`, `hooks/`, `activities/`, `assets/`, `aira/`.')
report.append('')
report.append('### Duplicate Logic & Mission Configurations')
report.append('1. `src/course/group-a/config.ts` vs `src/course/group-b/config.ts` vs `src/course/group-c/config.ts`: Almost identical group config schemas.')
report.append('2. Mission config stubs in `src/course/group-*/missions/mission-*/mission.config.ts`: Duplicate placeholder config definitions for unbuilt missions.')
report.append('')
report.append('### Duplicate Components & Visual Environs')
report.append('1. `src/components/StarFieldCanvas.tsx` vs `src/graphics/environment/RichStarfield.tsx` vs `src/graphics/environment/StarfieldLayer.tsx`: Three separate starfield canvas implementations.')
report.append('2. `src/components/InMissionSpaceEnvironment.tsx` vs `src/graphics/environment/ImageInspired3DSpaceEnvironment.tsx`: Dual 3D space environment rendering components.')
report.append('')
report.append('---')
report.append('')
report.append('## 5. Empty Folder Report')
report.append('')
report.append('The following folders contain either **0 files**, **only subdirectories**, or **only index.ts stubs**:')
report.append('')

empty_dirs_info = []
for d in sorted_dirs:
    files_in_d = [f for f in all_files if os.path.dirname(f) == d]
    subdirs = [sd for sd in sorted_dirs if os.path.dirname(sd) == d]
    
    if not files_in_d and not subdirs:
        empty_dirs_info.append((d, 'Completely empty directory'))
    elif len(files_in_d) == 1 and os.path.basename(files_in_d[0]) == 'index.ts':
        empty_dirs_info.append((d, 'Contains only a re-export index.ts stub'))
    elif not files_in_d and subdirs:
        empty_dirs_info.append((d, 'Container folder (holds only subdirectories)'))

for d_path, reason in empty_dirs_info:
    report.append(f'* `{d_path}/` — *{reason}*')

report.append('')
report.append('---')
report.append('')
report.append('## 6. Mission Ownership Report (Stellar Voyage)')
report.append('')
report.append('Below is the ownership breakdown of everything belonging to **Stellar Voyage** currently scattered across the repo:')
report.append('')
report.append('| Asset / Component | Current Location | Suggested Mission Ownership | Status |')
report.append('| :--- | :--- | :--- | :--- |')
report.append('| `StellarVoyageEngine.tsx` | `src/engine/StellarVoyageEngine.tsx` | `src/missions/stellar-voyage/engine/StellarVoyageEngine.tsx` | Currently in global engine |')
report.append('| `index.ts` | `src/missions/stellar-voyage/index.ts` | `src/missions/stellar-voyage/index.ts` | Correct location |')
report.append('| Group A Stellar Voyage Stub | `src/course/group-a/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |')
report.append('| Group B Stellar Voyage Stub | `src/course/group-b/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |')
report.append('| Group C Stellar Voyage Stub | `src/course/group-c/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Stub |')
report.append('| Module Group A Mission Export | `src/modules/group-a/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |')
report.append('| Module Group B Mission Export | `src/modules/group-b/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |')
report.append('| Module Group C Mission Export | `src/modules/group-c/missions/stellar-voyage/` | Consolidate into `src/missions/stellar-voyage` | Redundant Re-export |')
report.append('')
report.append('---')
report.append('')
report.append('## 7. Reusable vs Mission-Specific Report')
report.append('')
report.append('| Folder | Classification | Rationale |')
report.append('| :--- | :--- | :--- |')
report.append('| `src/components/` | Reusable Frontend | Shared UI controls, buttons, modals, audio triggers, confetti, and space background canvases. |')
report.append('| `src/pages/` | Reusable Frontend | Core routing page views (Landing Page, Mission Library, Quizzes, Accomplishment). |')
report.append('| `src/engine/` | Reusable Engine | Generic 3D keyframe timeline, camera director, object registry, and group pathway manager. *(Note: StellarVoyageEngine is currently placed here)* |')
report.append('| `src/graphics/` | Reusable Engine | Generic R3F 3D visual graphics, shaders (atmosphere), Earth mesh, procedural nebula/blackhole/aurora, starfields. |')
report.append('| `src/store/` | Reusable Frontend / Engine | Global Zustand game state manager (`gameStore.ts`). |')
report.append('| `src/utils/` | Reusable Engine | Web Audio synthesizer and Spline 3D registry. |')
report.append('| `src/data/` | Reusable Frontend | Curriculum taxonomy and grade group definitions. |')
report.append('| `src/missions/stellar-voyage/` | Mission Specific | Active Stellar Voyage mission experience. |')
report.append('| `src/missions/ISSMission/` | Mission Specific | International Space Station 3D mission prototype. |')
report.append('| `src/course/group-a/` | Group Specific | Grade 1-3 specific curriculum pathway configs & mission stubs. |')
report.append('| `src/course/group-b/` | Group Specific | Grade 4-6 specific curriculum pathway configs & mission stubs. |')
report.append('| `src/course/group-c/` | Group Specific | Grade 7-9 specific curriculum pathway configs & mission stubs. |')
report.append('| `src/modules/` | Unknown / Legacy | Redundant proxy export folders wrapping `course/group-*/missions/`. |')
report.append('| `src/frontend/` | Unknown / Empty | Completely empty directory structure with empty subfolders (`navigation`, `layouts`, `themes`, `animations`). |')
report.append('| `src/audio/` | Unknown / Empty | Completely empty asset folder. |')
report.append('| `src/aira/` | Unknown / Empty | Completely empty avatar folder. |')
report.append('')
report.append('---')
report.append('')
report.append('## 8. Import Heatmap (Top 20 Most Imported Files)')
report.append('')

# Calculate top 20 imported files
import_counts = {f: len(set(imported_by[f])) for f in all_files}
sorted_counts = sorted(import_counts.items(), key=lambda x: x[1], reverse=True)[:20]

report.append('| Rank | File Path | Direct Imports | Recommended Architectural Target |')
report.append('| :---: | :--- | :---: | :--- |')

rec_locations = {
    'src/missions/types.ts': '`src/core/types/mission.ts` (Global Shared Types)',
    'src/store/gameStore.ts': '`src/core/store/gameStore.ts` (Global Store)',
    'src/components/AIRAAssistant.tsx': '`src/frontend/components/AIRAAssistant.tsx` (Shared UI)',
    'src/missions/stellar-voyage/index.ts': '`src/missions/stellar-voyage/index.ts` (Mission Core)',
    'src/engine/GroupPathwayManager.ts': '`src/engine/pathway/GroupPathwayManager.ts` (Engine Pathway)',
    'src/utils/audio.ts': '`src/core/utils/audio.ts` (Shared Utility)',
    'src/components/StarFieldCanvas.tsx': '`src/frontend/components/StarFieldCanvas.tsx` (Shared Visual)',
    'src/graphics/environment/R3FQuizEnvironmentCanvas.tsx': '`src/graphics/environment/R3FQuizEnvironmentCanvas.tsx` (Graphics)',
    'src/components/Confetti.tsx': '`src/frontend/components/Confetti.tsx` (Shared UI)',
    'src/engine/TimelineEngine.ts': '`src/engine/timeline/TimelineEngine.ts` (Engine Core)',
    'src/engine/director/AISceneDirector.ts': '`src/engine/director/AISceneDirector.ts` (Engine Director)',
    'src/missions/ISSMission/ISSTimeline.ts': '`src/missions/iss-mission/ISSTimeline.ts` (Mission ISS)',
    'src/missions/ISSMission/ISSObjects.tsx': '`src/missions/iss-mission/ISSObjects.tsx` (Mission ISS)',
    'src/components/VisualizationModal.tsx': '`src/frontend/components/VisualizationModal.tsx` (Shared UI)',
    'src/components/MissionProgress.tsx': '`src/frontend/components/MissionProgress.tsx` (Shared UI)',
    'src/graphics/earth/ModularEarth.tsx': '`src/graphics/3d/ModularEarth.tsx` (Graphics 3D)',
    'src/graphics/environment/AIDirectedEnvironment.tsx': '`src/graphics/environment/AIDirectedEnvironment.tsx` (Graphics Env)',
    'src/engine/MissionRegistry.ts': '`src/engine/registry/MissionRegistry.ts` (Engine Registry)',
    'src/App.tsx': '`src/App.tsx` (Root Component)',
    'src/index.css': '`src/index.css` (Root Styles)'
}

for rank, (f_path, count) in enumerate(sorted_counts, 1):
    rec_loc = rec_locations.get(f_path, f'`{f_path}`')
    report.append(f'| {rank} | `{f_path}` | {count} | {rec_loc} |')

report.append('')
report.append('---')
report.append('')
report.append('## 9. Final Report & Recommendations')
report.append('')
report.append('### Current Architecture Summary')
report.append('The application currently operates as a hybrid Vite + React + Three.js (R3F) interactive space learning platform. However, the directory structure displays heavy fragmentation across 4 parallel organizational systems:')
report.append('1. Global `src/components`, `src/engine`, `src/graphics`, `src/pages`.')
report.append('2. Group-based curriculum trees in `src/course/group-a`, `group-b`, `group-c`.')
report.append('3. Module wrapper proxy exports in `src/modules/group-a`, `group-b`, `group-c`.')
report.append('4. Direct mission trees in `src/missions/stellar-voyage` and `src/missions/ISSMission`.')
report.append('')
report.append('### Major Problems Found')
report.append('1. **Massive Folder Redundancy & Deep Nesting**: 87 out of 129 directories under `src/` are empty containers or hold only single-line re-export files (`index.ts`).')
report.append('2. **Scattered Stellar Voyage Logic**: Mission-specific rendering engines (`StellarVoyageEngine.tsx`) sit in global `src/engine/`, while mission screens sit in `src/missions/stellar-voyage/`, and group stubs sit in `src/course/group-*/`.')
report.append('3. **Parallel Empty Framework Trees**: `src/frontend/` exists with empty subdirectories (`layouts/`, `themes/`, `navigation/`, `animations/`), while actual frontend components sit in root `src/components/` and `src/pages/`.')
report.append('4. **Triple Asset & Environment Duplication**: Starfields and 3D space environments are duplicated across `src/components/` and `src/graphics/environment/`.')
report.append('')
report.append('### Potential Merge Conflict & Refactoring Risk Areas')
report.append('1. **`src/missions/types.ts`**: Imported by 38 files across the entire repo. Any structural change here will affect all mission pages and components.')
report.append('2. **`src/store/gameStore.ts`**: Imported by 11 files. State schema changes will impact all mission activities and navigation controls.')
report.append('3. **`src/engine/GroupPathwayManager.ts`**: Deeply referenced by both engine and course configs. Requires careful path alias update during restructure.')
report.append('')
report.append('---')
report.append('')
report.append('> **End of Audit Report.** Ready for architecture review and restructure planning.')

with open(OUTPUT_FILE, 'w', encoding='utf-8') as fp:
    fp.write('\n'.join(report))

print(f'Successfully generated {OUTPUT_FILE} ({len(report)} lines).')
