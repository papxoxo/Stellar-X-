# Mission Development Guide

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
