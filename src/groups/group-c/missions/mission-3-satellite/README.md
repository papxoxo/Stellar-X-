# Mission 3: Satellite — "The Life of STELLAR-1"

A 10-minute, trainer-led, fully interactive mission following one satellite from
factory floor to graveyard orbit. 13 slides.

Structured to mirror `mission-2-space-engineering`: a self-contained cinematic
slide engine with its own orchestrator, state, overview hub and per-slide
folders.

---

## Status

| Phase | State |
|---|---|
| Slide specs (`slides/slide-NN/slide-NN.md`) | **written — awaiting sign-off** |
| STELLAR-1 model spec (`shared/STELLAR-1.md`) | **written — awaiting sign-off** |
| NASA texture assets | downloaded + verified (`public/textures/`) |
| Shared module implementation | not started |
| Slide implementation | not started |

Nothing is built until the specs are approved.

---

## Folder structure

```
mission-3-satellite/
├── README.md                    ← you are here
├── Mission.tsx                  # orchestrator: overview | slides | complete
├── MissionState.ts              # progress hook (stellar_group_c_mission_3_progress)
├── MissionOverview.tsx          # mission hub, 5 acts over 13 slides
├── MissionProgress.tsx
├── mission.config.ts            # MissionConfig registry metadata
├── index.ts                     # MissionPackage { config, EntryComponent }
├── shared/                      # used by ALL 13 slides — built once
│   ├── STELLAR-1.md             # hero model specification
│   ├── Stellar1.tsx             # THE satellite — one component, parametric
│   ├── EarthPBR.tsx             # NASA-textured Earth: day/night/clouds/ocean
│   ├── Moon.tsx                 # LRO colour + LOLA displacement
│   ├── SpaceEnvironment.tsx     # starfield, dust, sun rig, IBL
│   ├── SlideShell.tsx           # Canvas + composer + HUD + AIRA wrapper
│   ├── useBeatSequence.ts       # beat machine (auto | trainer | interaction)
│   ├── Hotspot.tsx InfoBubble.tsx DragSlot.tsx Gauge.tsx
│   ├── assets.ts                # texture preload manifest
│   ├── profile.ts               # group-tunable copy + depth flags
│   └── theme.ts
└── slides/slide-01 … slide-13/
    ├── slide-NN.md              # the spec — written BEFORE any code
    ├── beats.ts                 # beat definitions (camera, text, gating)
    ├── CameraSequence.ts
    ├── Slide.tsx
    └── components/
```

### Difference from Mission 2 — the `shared/` folder

Mission 2 re-declares `Environment.tsx` inside every slide folder; ten
near-identical copies of the same Earth shader. At 13 slides that is
unmanageable, and it makes "the same STELLAR-1 on every slide" impossible to
hold. Everything reusable lives in `shared/` and each slide becomes ~120 lines
of choreography instead of 400 lines of re-declared scene.

---

## Reuse across groups

This mission's content is common to all groups; only Group C is being built now.
To keep the later lift cheap, all group-varying values are isolated in
`shared/profile.ts` — **no group-specific values are hardcoded in any slide.**

```ts
interface MissionProfile {
  groupId; gradeRange; storageKey;
  copy: Record<SlideId, SlideCopy>;         // narration + labels, grade-tuned
  depth: {
    orbitalMath: boolean;                   // period/velocity numbers (slide 3)
    powerBudget: boolean;                   // battery/eclipse modelling (slide 9)
    debrisModel: boolean;                   // Kessler propagation (slide 11)
    massBudget: boolean;                    // kg constraints (slide 13)
  };
  challenge: 'guided' | 'standard' | 'open';  // slide 13 scoring strictness
}
```

The 3D scenes, animations, camera work and simulation mechanics are identical
for every group. Only copy and depth flags change:

| | Group A (3–4) | Group B (5–6) | Group C (7–9) |
|---|---|---|---|
| Vocabulary | "space helper" | "satellite", "orbit" | "payload", "LEO/GEO", "delta-v" |
| Numbers on screen | none | rounded ("about 400 km") | exact + units |
| `depth` flags | all false | `orbitalMath` | all true |
| Slide 13 | guided | standard | open |

The source doc is pitched at Grades 5–6, so that register is the baseline;
Group C sharpens it. When Groups A and B are added, this folder moves up to a
shared location and each group keeps a small adapter — it must not be
copy-pasted. (Mission 1 was: `Mission.tsx`, `config.ts` and `content/quizzes.ts`
are byte-identical in group-a, group-b and group-c today.)

---

## Slide index

| # | Slide | Time | Core idea | Interactive simulation |
|---|---|---|---|---|
| 1 | Meet STELLAR-1 | 0:00–0:45 | What is a satellite? | Object identification — Moon / Earth / STELLAR-1 |
| 2 | Why Satellites? | 0:45–1:30 | Why they matter | Blackout switchboard |
| 3 | Satellite Family | 1:30–2:15 | Types & orbits | Orbit dial |
| 4 | What's Inside? | 2:15–3:15 | Satellite parts | Assembly bench |
| 5 | Body & Brain | 3:15–3:45 | Bus vs payload | Bus/payload sorter |
| 6 | Built in India | 3:45–4:30 | ISRO ecosystem | Facility map + timeline |
| 7 | Testing | 4:30–5:15 | Surviving launch & space | Test chamber |
| 8 | Launch | 5:15–6:00 | Getting into orbit | Launch console |
| 9 | Daily Life | 6:00–6:45 | Operations | Ground station ops |
| 10 | Getting Old | 6:45–7:45 | End of mission | Degradation scrubber |
| 11 | Satellite Graveyard | 7:45–8:45 | Disposal | Disposal decision |
| 12 | Complete Life Cycle | 8:45–9:30 | Recap | Timeline reassembly |
| 13 | Mission Control Challenge | 9:30–10:00 | Engineering decision | Full design brief |

The overview hub groups these into five acts: **Meet (1–2) · Understand (3–5) ·
Build & Launch (6–8) · Operate (9–11) · Master (12–13)**.

---

## The spec template

Every `slide-NN.md` carries these sections, in this order:

`Learning Goal · Simulation Environment · Beat Sequence · Camera Sequence ·
3D Assets · Materials & Lighting · Interactive Simulation · Animation Timeline ·
On-Screen Text · AIRA Dialogue · Trainer Script · HUD · Group Variants ·
Performance Budget · Continuity Notes`

**Interactive Simulation is mandatory and is never "none".** Mission 2 shows why
this rule exists: its `slide-01.md` is 391 lines with a full Interactions
section, and slide-01 is the only genuinely interactive slide in that mission.
Slides 03–10 have ~50-line specs with no Interactions section — and no
interactivity. The template caused the gap.

Each Interactive Simulation section states: **mechanic, controls, success state,
failure/reset behaviour, and what it teaches.**

---

## Pacing: the beat machine

Slides are sequences of **beats**, not fixed timers. Each beat declares its
camera keyframe, its on-screen text, and how it advances:

- `auto` — advances after a stated duration (cinematic moments)
- `trainer` — holds until the trainer advances (questions, discussion)
- `interaction` — holds until the simulation reports success

Controls: `Space` / click → next · `←` → previous · `R` → replay current beat.
A beat pip strip in the HUD shows position within the slide.

This is what makes a trainer-led room workable. Mission 2 advances narration on
`setInterval(..., 3500)`, which runs away from a class that is mid-discussion.

---

## Assets

**Present** — NASA public domain, downloaded 2026-08-11, sources and shader
notes in `public/textures/README.md`:

```
public/textures/earth/{day,night,clouds,elevation}.jpg    3.0 MB
public/textures/moon/{color,height}.jpg                   245 KB
```

**To be authored:** STELLAR-1 — code-authored geometry, see
`shared/STELLAR-1.md`.

**Outstanding:** an IBL environment map for metal reflections. NASA publishes
none; either a CC0 Poly Haven studio HDRI or a procedurally generated cube map.
Until resolved, `SpaceEnvironment.tsx` generates one at runtime.

Textures load **once** via `shared/assets.ts` and are shared by all 13 slides.

---

## Performance budget

Per slide, targeting 60 fps on integrated graphics:

| | Budget |
|---|---|
| Draw calls | ≤ 120 |
| Triangles | ≤ 400 k |
| Textures resident | ≤ 12 MB (shared, loaded once) |
| Postprocessing | Bloom + SSAO + Vignette; DoF only on cinematic beats |
| `dpr` | `[1, 2]`, clamped to 1.5 on low-power devices |
| Repeated objects | instanced (satellite fleets, debris, stars) |

Slides are `lazy()`-loaded and each mounts exactly one `<Canvas>`. Tone mapping
is `ACESFilmic` on every slide — Mission 2 is inconsistent about this and the
slides that omit it look visibly flatter.

---

## Continuity contract

STELLAR-1 is **one component instance driven by props**, never a redrawn
illustration:

`Slide 1` complete → `4` exploded → `5` bus/payload split → `7` under test →
`8` inside fairing → `9` operating → `10` ageing → `11` retired → `12` all
states replayed → `13` rebuilt by the learner

Slides 10, 11 and 13 reuse the same `wear` and `explode` props. The continuity
the source doc demands falls out of the architecture rather than relying on
discipline.
