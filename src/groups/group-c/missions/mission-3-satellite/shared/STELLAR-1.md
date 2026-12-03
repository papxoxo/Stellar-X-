# STELLAR-1 — Hero Model Specification

The single most important asset in the mission. On screen for the full 10
minutes, across all 13 slides, in every group. Everything else in a scene can be
simplified; this cannot.

---

## How it is authored

**Code-authored geometry in React Three Fiber**, not an imported Blender file.

The trade-off, stated plainly: a hand-sculpted `.glb` would win on organic
detail — cable bundles, foil wrinkle, panel warp. Code-authored geometry wins on
everything else that matters here: it is version-controlled and diffable, it
takes props (which is what makes the continuity contract possible at all), it
costs no download, and it can be revised in response to review notes in minutes.

The quality bar is met through *technique*, not through import. The rules below
are what separate this from Mission 2's satellites — a box, a cone and two flat
planes at `mission-2-space-engineering/slides/slide-03/components/GEOSatelliteScene.tsx`.

### The seven rules

1. **No raw `boxGeometry` anywhere.** Every panel, bracket and box uses
   `RoundedBox` or an extruded bevelled profile, radius 0.004–0.012 model units.
   Hard 90° edges are the clearest tell of programmer 3D — real hardware catches
   a specular highlight on every edge, and that highlight is what reads as
   "manufactured".
2. **Multi-layer MLI foil.** The gold thermal blanket is not a gold colour. It
   is: metalness 1.0, roughness driven by crinkle noise (0.15–0.55), a normal
   map from the same noise at low amplitude, and a hue shift between amber and
   green across the Fresnel term. This is what makes a satellite read as *real*
   rather than as a toy.
3. **Every part gets its own material.** Nine materials, listed below. A model
   where everything shares one grey is exactly the "looks like one cloud"
   problem.
4. **Greebles are mandatory.** Thruster nozzles, connector blocks, cable runs,
   feed horns, radiator fins, fasteners, a star-tracker baffle,
   separation-ring bolts. Small, non-uniform, asymmetric.
5. **IBL or it looks flat.** Metal with nothing to reflect renders black. An
   environment map is required, not optional.
6. **Asymmetry by default.** One dish larger than the other, antenna offset from
   the centreline, foil seams unaligned. Real spacecraft are never symmetric,
   and asymmetry is the second-clearest realism cue after bevels.
7. **Wear is a shader parameter, not a second model.**

---

## Component API

```tsx
<Stellar1
  deploy={0..1}        // solar arrays: stowed (0) → fully extended (1)
  explode={0..1}       // components separate along authored paths
  wear={0..1}          // solar degradation, pitting, foil discolouration
  highlight={PartId | null}            // isolate + rim-light one part, dim rest
  section={'bus' | 'payload' | null}   // colour-code the two halves
  scanning={boolean}   // payload sensor sweep animation
  spin={number}        // idle rotation rate (rad/s)
  fairing={0..1}       // launch-fairing shroud opacity (slide 8)
/>
```

Sub-groups are named and individually addressable so slides can target them:

`bus` · `payload` · `panelL` · `panelR` · `panelHingeL` · `panelHingeR` ·
`dishHi` · `dishLo` · `antennaOmni` · `thrusterCluster` · `starTracker` ·
`radiatorL` · `radiatorR` · `battery` · `computer` · `reactionWheels` ·
`propellantTank` · `separationRing` · `mliFoil`

`PartId` is the union of those names — one id list, used by slides 4, 5, 7, 9
and 13.

---

## Geometry breakdown

Target ~45 k triangles at LOD0, ~12 k at LOD1.

### Bus (the body)

- Central structure: 1.0 × 1.2 × 1.0 rounded box, bevel 0.01
- Wrapped in MLI foil panels as **separate slightly-offset shells** with visible
  seams and taped edges — not a texture painted on the box
- Corner brackets and longerons in bare aluminium
- Separation ring at the base: 24 bolt heads around a machined flange
- Propellant tank visible through a service-panel cutout

### Solar arrays

- Two wings, 3 panels each, panel 1.6 × 0.7 × 0.03
- Hinges are real geometry: yoke, pivot pin, damper cylinder
- Panel surface is a **shader**, not a colour: cell grid (6 × 14 per panel),
  busbar lines, inter-cell gaps, anisotropic sun sweep, blue-violet Fresnel,
  slight bow across the long axis
- `deploy` drives hinge rotation on a spring-damper ease, panels unfolding in
  sequence rather than all at once

### Payload

- Primary imaging aperture: baffled cylinder, internal vanes visible at the
  opening, dark anti-reflective interior
- Radiator panels: white ceramic, fluted, facing away from the sun
- Sensor head with a protective cover that opens on `scanning`

### Antennas

- High-gain parabolic dish, radius 0.75, feed horn on a tripod strut, mesh
  backing structure, two-axis gimbal
- Low-gain dish, radius 0.4, deliberately different mount
- Omni whip antenna, offset from centreline

### Propulsion & control

- Four thruster clusters, 3 bell nozzles each, scorched at the throat
- Reaction wheel housings (visible in exploded view only)
- Star tracker with a rectangular baffle at an odd angle

---

## Materials

| # | Material | Base | Metal | Rough | Notes |
|---|---|---|---|---|---|
| 1 | MLI gold foil | `#c8962e` | 1.0 | 0.15–0.55 noise | crinkle normal, Fresnel hue shift |
| 2 | MLI silver foil | `#c9ccd1` | 1.0 | 0.20–0.60 noise | anti-sun face |
| 3 | Bare aluminium | `#9aa0a6` | 0.95 | 0.28 | machined, brushed anisotropy |
| 4 | White ceramic radiator | `#eef1f4` | 0.05 | 0.55 | slight subsurface warmth |
| 5 | Solar cell | shader | 0.6 | 0.18 | cell grid + busbars + sweep |
| 6 | Dish white | `#e8eaed` | 0.1 | 0.42 | AO inside the parabola |
| 7 | Anodised black | `#141619` | 0.7 | 0.35 | baffles, sensor interiors |
| 8 | Scorched nozzle | `#3a3230` | 0.9 | 0.62 | gradient toward the throat |
| 9 | Kapton amber | `#b8862b` | 0.4 | 0.5 | tape, cable wrap |

---

## The `wear` parameter (slides 10–12)

`wear` runs 0 → 1 and drives, continuously and reversibly:

- Solar cell tint: saturated blue-violet → desaturated grey-brown
- Micrometeoroid pits: masked detail layer, count scaling with `wear`
- MLI foil: gold → bleached and brittle, two torn corners past `wear > 0.6`
- Radiator white → yellowed
- A visible panel crack past `wear > 0.8`
- A slow attitude wobble introduced into the idle animation

Ageing is a parameter and not a second model because slide 10's scrubber drags
`wear` in real time and slide 12 replays the whole range in four seconds.

---

## The `explode` parameter (slides 4, 5, 12)

Each named sub-group carries an explode vector and a stagger index. At
`explode = 1` the satellite is fully separated into labelled components in a
readable arrangement — **not** a uniform radial burst, which turns into visual
soup. Groups travel along authored paths so nothing overlaps at any point in the
range.

Slide 5 uses a partial explode (`0.35`) with `section` set, so the bus half and
the payload half separate into two colour-coded clusters without fully
disassembling.

---

## Lighting requirements

STELLAR-1 must never be lit by a single directional light.

- **Key** — the Sun: directional, `#fff4e6`, intensity 3.0, casts shadows
- **Fill** — Earth albedo: large hemisphere or area light from below, `#4a7fd4`,
  intensity 0.4. Real satellites are lit blue from underneath; this is the cue
  that sells "in orbit"
- **Rim** — cool backlight, `#8fb4ff`, intensity 0.6, separating the silhouette
  from the starfield
- **IBL** — environment map for metal reflection, mandatory
- Tone mapping `ACESFilmic`, exposure ~1.1

---

## LOD and instancing

| Context | LOD | Notes |
|---|---|---|
| Hero — slides 1, 4, 5, 7, 9, 10 | LOD0, ~45 k tris | full greebles |
| Mid — slides 3, 8, 11 | LOD1, ~12 k tris | greebles merged, seams baked |
| Fleet — slide 1 close, slide 3, slide 11 debris | LOD2, ~1.5 k tris | instanced |

The slide 1 closing shot shows dozens of satellites: LOD2 instances with
per-instance variation in dish size, panel count and foil hue, so the fleet does
not read as one object stamped repeatedly.

---

## Review checklist

STELLAR-1 is not signed off until all of these pass:

- [ ] No visible hard 90° edge anywhere on the model
- [ ] Every straight edge catches a specular highlight as the camera moves
- [ ] Foil reads as foil both at 2 m and at 20 cm from camera
- [ ] Silhouette is recognisable and asymmetric from any angle
- [ ] At least 30 distinct greeble elements
- [ ] Nine distinct materials in use
- [ ] Metal reflects the environment (not black)
- [ ] `deploy`, `explode`, `wear` are continuous and reversible, no popping
- [ ] Blue Earth-fill visible on the underside
- [ ] Frame time under 8 ms at LOD0, alone in frame
