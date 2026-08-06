import os
import shutil

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')
DOCS_DIR = os.path.join(PROJECT_ROOT, 'docs')

# Create docs structure
dirs = [
    os.path.join(DOCS_DIR, 'architecture'),
    os.path.join(DOCS_DIR, 'developer-guide'),
    os.path.join(DOCS_DIR, 'missions'),
    os.path.join(DOCS_DIR, 'api'),
    os.path.join(DOCS_DIR, 'assets'),
    os.path.join(PROJECT_ROOT, 'scripts', 'build'),
    os.path.join(PROJECT_ROOT, 'scripts', 'audit'),
    os.path.join(PROJECT_ROOT, 'public', 'images'),
    os.path.join(PROJECT_ROOT, 'public', 'videos'),
    os.path.join(PROJECT_ROOT, 'public', 'fonts'),
    os.path.join(PROJECT_ROOT, 'public', 'audio'),
]

for d in dirs:
    os.makedirs(d, exist_ok=True)

# Move audit report to docs/architecture/ARCHITECTURE_AUDIT.md
audit_src = os.path.join(PROJECT_ROOT, 'PROJECT_ARCHITECTURE_AUDIT.md')
audit_dst = os.path.join(DOCS_DIR, 'architecture', 'ARCHITECTURE_AUDIT.md')
if os.path.exists(audit_src):
    shutil.copy(audit_src, audit_dst)

# DEVELOPER_GUIDE.md
dev_guide = """# Developer Guide & Architecture Manual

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
"""
with open(os.path.join(DOCS_DIR, 'developer-guide', 'DEVELOPER_GUIDE.md'), 'w', encoding='utf-8') as fp:
    fp.write(dev_guide)

# MISSION_DEVELOPMENT_GUIDE.md
mission_guide = """# Mission Development Guide

Every mission exposes a single public entry point: `Mission.tsx`.

## Standard Mission Layout
```text
mission-folder/
├── Mission.tsx                  # Public Entry Component
├── config.ts                    # Metadata config
├── index.ts                     # Package exports
├── content/                     # Slides, quiz questions, truth/bluff
├── aira/                        # Companion hints & dialogs
├── cinematics/                  # Launch/intro sequence animations
├── visualizations/              # 3D models & keyframe timelines
└── environment/                 # 3D background choreography setup
```
"""
with open(os.path.join(DOCS_DIR, 'missions', 'MISSION_DEVELOPMENT_GUIDE.md'), 'w', encoding='utf-8') as fp:
    fp.write(mission_guide)

# Group READMEs
group_descriptions = {
    'group-a': ('Group A (Grades 3–4)', 'Developer A', 'Space Secrets & Cosmic Foundations'),
    'group-b': ('Group B (Grades 5–6)', 'Developer B', 'Space Tech Explained & Orbital Dynamics'),
    'group-c': ('Group C (Grades 7–9)', 'Developer C', 'Space Engineering & Astrophysics')
}

for grp, (gname, owner, topic) in group_descriptions.items():
    g_readme = f"""# {gname} - Curriculum Group Ownership

## Group Metadata
- **Grade Target**: {gname}
- **Developer Owner**: {owner}
- **Curriculum Focus**: {topic}

## Missions Directory
Every mission under this group is physically independent and maintained by {owner}.

```text
src/groups/{grp}/
├── config.ts                    # Group configuration
├── index.ts                     # Group mission exports
└── missions/
    └── mission-1-stellar-voyage/ # Physical Stellar Voyage implementation
```
"""
    with open(os.path.join(SRC_DIR, 'groups', grp, 'README.md'), 'w', encoding='utf-8') as fp:
        fp.write(g_readme)

    # Mission README
    m_readme = f"""# Mission 1: Stellar Voyage ({gname})

## Overview
Physical implementation of **Stellar Voyage** tailored for {gname}.

## Folder Structure
- `Mission.tsx`: Single public entry component.
- `config.ts`: Mission metadata config.
- `content/`: Intro slides, quiz questions, truth/bluff items.
- `aira/`: AIRA companion hints.
- `cinematics/`: Launch sequence overlays.
- `visualizations/`: Space station 3D models and camera timelines.
- `environment/`: 3D space background choreography.
"""
    with open(os.path.join(SRC_DIR, 'groups', grp, 'missions', 'mission-1-stellar-voyage', 'README.md'), 'w', encoding='utf-8') as fp:
        fp.write(m_readme)

print("Documentation and README files created successfully.")
