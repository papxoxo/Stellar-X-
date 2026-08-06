import os
import re
import json
from collections import defaultdict

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

all_src_files = []
for root, dirs, files in os.walk(SRC_DIR):
    for f in sorted(files):
        all_src_files.append(os.path.relpath(os.path.join(root, f), PROJECT_ROOT))

file_set = set(all_src_files)
file_imports = defaultdict(list)
imported_by = defaultdict(list)

import_regex = re.compile(r'(?:import|export)\s+(?:[\s\S]*?from\s+)?[\'\"]([^\'\"]+)[\'\"]')

for f_rel in sorted(all_src_files):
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
                        file_imports[f_rel].append((m, matched_target))
                        imported_by[matched_target].append((m, f_rel))
        except Exception as e:
            pass

runtime_entry_points = [
    'src/missions/stellar-voyage/index.ts',
    'src/engine/StellarVoyageEngine.tsx',
    'src/pages/IntroductionPage.tsx',
    'src/pages/QuizChallenge.tsx',
    'src/pages/TruthOrBluff.tsx',
    'src/pages/MissionAccomplished.tsx'
]

dep_set = set()
queue = list(runtime_entry_points)
while queue:
    curr = queue.pop(0)
    if curr in dep_set:
        continue
    dep_set.add(curr)
    for raw_imp, target in file_imports[curr]:
        if target not in dep_set:
            queue.append(target)

file_purposes = {
    'src/missions/stellar-voyage/index.ts': 'Stellar Voyage mission package defining metadata, intro slides, 7 quiz questions, 9 truth-or-bluff statements.',
    'src/missions/types.ts': 'Core TypeScript interfaces for mission packages, quiz questions, intro scenes, truth/bluff items, and user progress.',
    'src/store/gameStore.ts': 'Central Zustand state management store tracking active mission, quiz step index, user score, XP, AIRA state, and sound toggles.',
    'src/components/AIRAAssistant.tsx': 'Interactive AI avatar dialog UI component providing contextual hints and encouragement.',
    'src/components/VisualizationModal.tsx': 'Interactive modal dialog component displaying 3D visualizations for mission concepts.',
    'src/components/Confetti.tsx': 'Particle confetti canvas celebration effect for quiz and mission milestone completions.',
    'src/components/MissionProgress.tsx': 'Top progress bar tracking completion percentage and section milestones.',
    'src/components/SplineScene.tsx': '3D Spline scene renderer component embedding interactive models.',
    'src/engine/StellarVoyageEngine.tsx': 'Active 3D R3F canvas renderer, camera controller, and timeline driver specifically executing Stellar Voyage 3D scenes.',
    'src/engine/TimelineEngine.ts': 'Keyframe animation driver syncing 3D object movement, camera positions, and scene transitions.',
    'src/engine/GroupPathwayManager.ts': 'Manages grade group pathway variations (Group A, B, C) and mission difficulty scaling.',
    'src/engine/MissionRegistry.ts': 'Central registry mapping mission IDs (`stellar-voyage`) to mission config objects and execution components.',
    'src/engine/PhysicsController.ts': 'Physics calculation engine handling orbital velocities and particle trajectories.',
    'src/engine/director/AISceneDirector.ts': 'AI-driven scene director generating dynamic environment adjustments based on user state.',
    'src/graphics/earth/ModularEarth.tsx': 'Interactive 3D Earth mesh with day/night texture blending and Rayleigh atmosphere.',
    'src/graphics/environment/AIDirectedEnvironment.tsx': 'Dynamic 3D space background responding to AI Scene Director parameters.',
    'src/graphics/environment/AsteroidField.tsx': 'Instanced 3D asteroid belt mesh scatter renderer.',
    'src/graphics/environment/R3FQuizEnvironmentCanvas.tsx': 'Dedicated R3F 3D background canvas for quiz and truth-or-bluff screens.',
    'src/graphics/environment/RichStarfield.tsx': 'High-density 3D starfield particle background.',
    'src/graphics/environment/SaturnRingsMesh.tsx': 'Procedural geometry mesh for Saturn ring rendering.',
    'src/graphics/procedural/aurora/ProceduralAurora.tsx': 'Volumetric procedural aurora wave animation shader component.',
    'src/graphics/procedural/nebula/ProceduralNebula.tsx': 'Volumetric procedural nebula mesh renderer with color gradients.',
    'src/graphics/shaders/AtmosphereShader.ts': 'Custom GLSL shader material for planetary atmospheric glow scattering.',
    'src/overlay/EngineControls.tsx': 'Floating developer overlay panel controlling timeline playback and debug camera angles.',
    'src/overlay/OrbitCounterHUD.tsx': 'In-game HUD overlay displaying orbital velocity, altitude, and active objective.',
    'src/pages/IntroductionPage.tsx': 'Mission narrative intro page rendering slide carousel before launching activities.',
    'src/pages/QuizChallenge.tsx': 'Interactive multiple-choice quiz page with 3D space background and instant feedback.',
    'src/pages/TruthOrBluff.tsx': 'Interactive True/False card flip challenge page with 3D visualization triggers.',
    'src/pages/MissionAccomplished.tsx': 'Mission completion celebration page awarding badges, XP score summary, and recap.',
    'src/utils/audio.ts': 'Web Audio API sound synthesizer generating sci-fi sound effects and audio feedback.',
    'src/utils/splineRegistry.ts': 'Registry mapping Spline 3D scene URLs to asset keys.',
    'src/modules/group-a/index.ts': 'Group A mission export module.',
    'src/modules/group-b/index.ts': 'Group B mission export module.',
    'src/modules/group-c/index.ts': 'Group C mission export module.',
    'src/missions/ISSMission/ISSObjects.tsx': '3D model components for ISS space station modules.',
    'src/missions/ISSMission/ISSTimeline.ts': 'Timeline keyframes and camera waypoints for space station navigation.'
}

classifications = {
    'src/missions/stellar-voyage/index.ts': 'Mission-specific',
    'src/engine/StellarVoyageEngine.tsx': 'Mission-specific',
    'src/missions/ISSMission/ISSObjects.tsx': 'Mission-specific',
    'src/missions/ISSMission/ISSTimeline.ts': 'Mission-specific',
    'src/pages/IntroductionPage.tsx': 'Reusable Frontend',
    'src/pages/MissionAccomplished.tsx': 'Reusable Frontend',
    'src/overlay/OrbitCounterHUD.tsx': 'Reusable Frontend',
    'src/engine/GroupPathwayManager.ts': 'Reusable Engine',
    'src/engine/MissionRegistry.ts': 'Reusable Engine',
    'src/engine/PhysicsController.ts': 'Reusable Engine',
    'src/engine/director/AISceneDirector.ts': 'Reusable Engine',
    'src/overlay/EngineControls.tsx': 'Reusable Engine',
    'src/modules/group-a/index.ts': 'Reusable Engine',
    'src/modules/group-b/index.ts': 'Reusable Engine',
    'src/modules/group-c/index.ts': 'Reusable Engine',
    'src/pages/QuizChallenge.tsx': 'Shared Quiz System',
    'src/pages/TruthOrBluff.tsx': 'Shared Quiz System',
    'src/graphics/environment/R3FQuizEnvironmentCanvas.tsx': 'Shared Quiz System',
    'src/components/Confetti.tsx': 'Shared Animation System',
    'src/engine/TimelineEngine.ts': 'Shared Animation System',
    'src/components/VisualizationModal.tsx': 'Shared Visualization System',
    'src/components/SplineScene.tsx': 'Shared Visualization System',
    'src/graphics/earth/ModularEarth.tsx': 'Shared Visualization System',
    'src/graphics/environment/AIDirectedEnvironment.tsx': 'Shared Visualization System',
    'src/graphics/environment/AsteroidField.tsx': 'Shared Visualization System',
    'src/graphics/environment/RichStarfield.tsx': 'Shared Visualization System',
    'src/graphics/environment/SaturnRingsMesh.tsx': 'Shared Visualization System',
    'src/graphics/procedural/aurora/ProceduralAurora.tsx': 'Shared Visualization System',
    'src/graphics/procedural/nebula/ProceduralNebula.tsx': 'Shared Visualization System',
    'src/graphics/shaders/AtmosphereShader.ts': 'Shared Visualization System',
    'src/store/gameStore.ts': 'Shared Progress System',
    'src/components/MissionProgress.tsx': 'Shared Progress System',
    'src/components/AIRAAssistant.tsx': 'Shared AIRA System',
    'src/missions/types.ts': 'Global Utility',
    'src/utils/audio.ts': 'Global Utility',
    'src/utils/splineRegistry.ts': 'Global Utility'
}

sorted_deps = sorted(list(dep_set))

print('=== STELLAR VOYAGE DEPENDENCY AUDIT REPORT ===\n')

for idx, f in enumerate(sorted_deps, 1):
    purpose = file_purposes.get(f, 'Component / Module file.')
    cls = classifications.get(f, 'Global Utility')
    
    # Filter imported_by to only include files within the dep_set or key entry points
    ib_list = [ib_file for _, ib_file in imported_by[f] if ib_file in dep_set or ib_file in ['src/App.tsx', 'src/main.tsx']]
    ib_unique = sorted(list(set(ib_list)))
    
    imp_list = [target for _, target in file_imports[f] if target in dep_set]
    imp_unique = sorted(list(set(imp_list)))
    
    print(f"### {idx}. `{f}`")
    print(f"* **Current Location**: `{f}`")
    print(f"* **Purpose**: {purpose}")
    print(f"* **Classification**: `{cls}`")
    
    if ib_unique:
        print(f"* **Imported By**:")
        for ib in ib_unique:
            print(f"  - `{ib}`")
    else:
        print(f"* **Imported By**: None (Top-level screen / root module)")
        
    if imp_unique:
        print(f"* **Imports**:")
        for imp in imp_unique:
            print(f"  - `{imp}`")
    else:
        print(f"* **Imports**: None (Leaf utility / type definition)")
    print()

