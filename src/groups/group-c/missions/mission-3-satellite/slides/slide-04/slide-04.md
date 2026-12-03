# Slide 04 — What's Inside?

**Time:** 2:15–3:15 · **Core idea:** Satellite parts

---

## Learning Goal

The longest slide in the mission, and the first time STELLAR-1 opens up. Until
now students have seen one complete machine. Now they build it.

By the end the learner should be able to name and place:

- Solar panels and battery — power
- Antenna and transponder — communication
- Payload (camera / sensor) — the job
- On-board computer — the brain
- Thrusters and propellant — movement
- Reaction wheels and star tracker — pointing
- Structure and thermal blanket — holding it together and keeping it alive

---

## Simulation Environment

A clean-room assembly bay, not open space. Soft overhead panels, a slow-turning
work platform, tool racks and part crates around the edges, faint dust in the
light beams. STELLAR-1 sits on the platform, closed.

The shift of location matters: students should feel they have walked out of the
documentary and onto the factory floor.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `bay` | auto | 3.0 s | Descend into the assembly bay, STELLAR-1 closed on the platform |
| B1 | `open` | auto | 5.0 s | The satellite explodes outward into labelled components |
| B2 | `tour` | auto | 8.0 s | Camera walks the components, each naming itself in turn |
| B3 | `question` | **trainer** | — | "Which of these could we remove and still have a satellite?" |
| B4 | `assemble` | **interaction** | — | The bench: learner rebuilds STELLAR-1 from loose parts |
| B5 | `power-on` | auto | 5.0 s | Assembled satellite powers up, panels deploy, systems come online |

---

## Camera Sequence

**B0** — descends from the orbital framing of slide 3 into the bay through a
match cut: Earth fills frame, whites out, resolves into the bay's white ceiling.

**B1** — slow pull back as `explode` animates 0 → 1, keeping the growing
assembly inside the frame at a constant fill.

**B2** — an authored walk: seven short moves, each ending framed on one
component group with the rest defocused. DoF is on throughout this beat, focus
locked to the active component.

**B4** — fixed three-quarter working view with the empty chassis centre-frame
and the parts tray along the bottom. Camera does not move during assembly except
a small nudge toward each successful placement.

**B5** — slow orbit around the completed satellite as it powers up.

---

## 3D Assets

- **Assembly bay** — floor grid, overhead light panels (area lights), work
  platform with a rotating collar, part crates, cable spools, a clean-room
  window with figures behind it
- **STELLAR-1** — `shared/Stellar1.tsx`, LOD0. This slide drives `explode` from
  0 → 1 and back. **All sub-group names defined in `shared/STELLAR-1.md` are
  used here**; this is the slide the naming exists for
- **Component labels** — 3D-anchored leader lines with a short caption, drawn in
  order of the tour
- **Parts tray** — the same component meshes at reduced scale, draggable
- **Volumetric light shafts** from the overhead panels, with dust motes

---

## Materials & Lighting

Completely different lighting from every other slide, deliberately:

- **Key:** overhead soft area lights, `#f4f7fb`, intensity 2.2 — a clean room,
  not sunlight
- **Fill:** bounce from the white floor, `#dde5f0`, intensity 0.6
- **Accent:** cool blue rim from the clean-room window
- Shadows are soft and contact-tight; SSAO carries the weight here
- Post: Bloom low (threshold 0.85), SSAO strong, DoF on during B2, Vignette light

This is the one slide where STELLAR-1 is seen under flat, honest, well-lit
conditions — which is exactly when the model's material work is under the most
scrutiny. See the review checklist in `shared/STELLAR-1.md`.

---

## Interactive Simulation

**Mechanic — Assembly Bench.**

The chassis sits exploded on the platform. A left-side panel presents the component assembly cards with custom SVG icons. Clicking a part triggers its assembly animation, snapping that component back into place on the satellite body. All `EXPLODE_OFFSETS` use Y ≥ 0 to ensure parts never clip into the platform floor.

**Controls**

| Input | Result |
|---|---|
| Click a part card in the sidebar | Part animates from its exploded offset to 0 and snaps into place |
| Hover a part card | Highlights the card and applies hover feedback |
| Tour beat | Highlighted component pops out spatially (`partExplode = 2.5`) away from the cluster |
| All 7 parts assembled | Remaining cosmetic parts snap to 0, satellite fully seals, B5 power-up runs |

**The seven placements**

1. Solar panels → wing hinges
2. Battery → bus interior, lower bay
3. On-board computer → bus interior, upper bay
4. Antenna / transponder → the Earth-facing deck
5. Payload camera → the aperture mount, facing Earth
6. Thrusters → the four corner clusters
7. Reaction wheels + star tracker → the pointing bay

**Success state.** All seven placed. The chassis seals, `explode` animates back
to 0, and B5's power-up sequence runs. A system checklist ticks down the right
edge as each part goes in.

**Failure / reset.** Wrong placements never destroy progress — the part simply
returns. After two failed attempts on the same part, its correct socket gets a
soft outline. `R` empties the chassis and refills the tray.

**Constraint that makes it a simulation and not a puzzle:** the payload can be
mounted facing Earth or facing away. Both accept. Mounting it facing away is
allowed, and at B5 the satellite powers up with a payload that photographs
empty space. AIRA flags it, and the learner may re-seat it. This is the first
time the mission lets a real engineering mistake stand and then shows its
consequence.

**What it teaches.** Parts are not a list to memorise; each occupies a place for
a reason. Sockets are shaped by function — power near the bus, sensors on the
Earth-facing deck, thrusters at the extremities for leverage.

---

## Animation Timeline

```
0.0s   B0 — match cut from orbit into the bay; platform begins its slow turn
3.0s   B1 — explode 0 → 1 over 5 s, groups staggered along authored paths
8.0s   B2 — tour begins; component 1 labelled, DoF focus pulls to it
       (7 components × ~1.1 s each)
16.0s  B3 — tour ends on the full exploded view, question card fades up
  ⏸    HOLD — discussion
       B4 — parts tray slides up, chassis sockets begin pulsing
  ⏸    HOLD — until all seven placed
+0.5s  B5 — chassis seals, explode 1 → 0
+2.0s  Power-up: computer boots, panels deploy, antenna gimbals to Earth
+4.0s  Status board reads ALL SYSTEMS NOMINAL
```

---

## On-Screen Text

**B2 — component captions** (one line each, appearing with the tour)

> **SOLAR PANELS** — turn sunlight into electricity
> **BATTERY** — stores power for the dark side of Earth
> **ANTENNA** — sends data down and takes commands up
> **PAYLOAD** — the instrument that does the actual job
> **COMPUTER** — decides what to do and when
> **THRUSTERS** — small pushes to stay in the right place
> **STRUCTURE & BLANKET** — holds it together, keeps it from cooking or freezing

**B3**

> # WHICH PART COULD WE REMOVE?
> *And still have a working satellite?*

**B4**

> **BUILD STELLAR-1** — 0 / 7 systems installed

**B5**

> **ALL SYSTEMS NOMINAL**

---

## AIRA Dialogue

**B1:** "Same machine. Now you can see inside it."

**B4, on a wrong placement:** "Close — but think about what that part needs to
see, or be near."

**B4, payload facing away:** "It's installed. It's just pointed at nothing."

**B5:** "That's a complete spacecraft. Now — which half of it is the *job*, and
which half just keeps it alive?"

---

## Trainer Script

**At B3:** "Nothing here is decoration. But some of these parts exist to do the
mission, and some exist only to keep the satellite working. Can anyone spot the
difference?"

That question is the bridge into Slide 5 — don't answer it here.

**During B4:** hand each part to a different student. Seven parts, seven turns.

---

## HUD

Right edge: the seven-system checklist, ticking as parts are installed.
Bottom: the parts tray. Top-left mission chip, top-right beat pips.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Parts to place | 4 (panels, battery, antenna, camera) | 6 | all 7 |
| Captions | one short phrase | as written | as written + a spec line (power W, mass kg) |
| Payload-facing trap | disabled | enabled | enabled |
| Tour length | 4 stops | 6 stops | 7 stops |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 130 (highest in the mission) |
| Triangles | ≤ 380 k — STELLAR-1 at LOD0 exploded is the peak load |
| Area lights | 3, baked-quality via env map rather than real-time area lights |
| DoF | B2 only |

This is the heaviest slide. If frame time slips, drop the clean-room window
figures and the crate detail first — never the satellite.

---

## Continuity Notes

This slide defines the component vocabulary used for the rest of the mission.
Every part named here reappears:

- **Slide 5** — the same parts sorted into bus and payload
- **Slide 7** — these parts are what the tests are shaking and freezing
- **Slide 9** — the battery and antenna are what the learner manages
- **Slide 10** — the panels and battery are what degrade
- **Slide 13** — the learner picks from this same set under constraints

Use the identical label wording every time. A part called "payload" here must
not become "instrument" on slide 9.
