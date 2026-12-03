# Slide 03 — Satellite Family

**Time:** 1:30–2:15 · **Core idea:** Types and orbits

---

## Learning Goal

Slide 2 ended by giving STELLAR-1 a job. This slide asks *where* it should live,
and shows that the choice of orbit is a trade-off, not a preference.

By the end the learner should understand:

- Satellites sit at different altitudes, and altitude changes everything
- Low orbit = close, fast, small coverage; high orbit = far, slow, wide coverage
- The job determines the orbit
- Four broad families: communication, navigation, weather/observation, science

---

## Simulation Environment

Earth returns to full view, now with three orbital shells drawn as translucent
bands: **LEO** (~400–1200 km), **MEO** (~20,000 km), **GEO** (~36,000 km). The
bands are visually to scale relative to each other so the enormous jump to GEO
lands physically.

STELLAR-1 floats loose, unassigned, between the shells. The learner puts it
somewhere.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `shells` | auto | 4.0 s | Three orbital bands draw outward from Earth in sequence |
| B1 | `family` | auto | 5.0 s | Four satellite families fade in at their characteristic altitudes |
| B2 | `question` | **trainer** | — | "Where should STELLAR-1 go?" |
| B3 | `orbit-dial` | **interaction** | — | Learner drags STELLAR-1 between altitudes and reads the consequences |
| B4 | `commit` | **interaction** | — | Learner commits to an orbit; the choice is recorded for slide 8 |
| B5 | `confirm` | auto | 4.0 s | Chosen orbit locks in, coverage footprint sweeps Earth |

---

## Camera Sequence

**B0** — starts close to Earth `[0, 2, 9]` and pulls back as each shell draws,
ending at `[0, 8, 46]` with GEO in frame. The pull-back is timed so each shell
arrives at the frame edge exactly as it is named.

**B3** — camera is bound to the dial. As the learner drags STELLAR-1 outward,
the camera tracks it and dollies back, so the satellite stays at a constant
screen size while Earth shrinks. This is the whole point of the shot: *you are
not getting bigger, Earth is getting further away.*

**B5** — swing to a polar three-quarter view to show the coverage footprint
sweeping across the surface.

---

## 3D Assets

- **Earth** — `shared/EarthPBR.tsx`, full globe, unchanged from slide 1
- **Orbital shells** — three translucent spherical bands, additive, faint grid
  lines, labelled at the frame edge with a leader line
- **Family exemplars** — four LOD1 satellites, colour-coded to slide 2's service
  colours:
  - Communication (GEO) — large dishes, gold foil
  - Navigation (MEO) — cross-dipole antenna array
  - Weather/observation (LEO polar) — imaging aperture down
  - Science (elliptical) — instrument boom, dish pointed away from Earth
- **STELLAR-1** — LOD0, `deploy={1}`, draggable, with a trailing orbit-path
  preview
- **Coverage footprint** — a projected cone-to-surface cap, animating as
  altitude changes

---

## Materials & Lighting

Same rig as slide 1 (sun key, Earth fill, cool rim, IBL, ACESFilmic). The shells
are additive with a soft inner falloff so they read as volumes, not wireframes.

The footprint cap uses a scrolling hex-grid shader clipped to Earth's surface,
in the colour of the currently selected family.

Post: Bloom, SSAO, Vignette. No DoF — depth is the subject here and blurring it
would fight the lesson.

---

## Interactive Simulation

**Mechanic — Orbit Dial.**

STELLAR-1 is grabbable. Dragging it away from Earth raises its altitude
continuously; a vertical dial on the right edge shows where it sits. Four live
readouts update as it moves.

**Controls**

| Input | Result |
|---|---|
| Drag STELLAR-1 up/down (or drag the dial) | Altitude changes continuously, 300 km → 36,000 km |
| Release | Satellite settles into the nearest stable orbit and begins moving at the correct relative speed |
| Click a family exemplar | Snaps STELLAR-1 to that family's altitude and shows its rationale |
| **Commit** button | Locks the choice, advances to B5 |

**Live readouts** (Group C sees numbers; see Group Variants)

| Readout | Behaviour |
|---|---|
| Altitude | 300 km → 36,000 km |
| Orbital period | 90 min → 24 h |
| Ground speed | fast streak → apparently stationary |
| Coverage | small moving cap → nearly a full hemisphere |
| Signal delay | ~2 ms → ~120 ms round trip |

**Success state.** The learner has visited all three shells (the dial marks each
as explored) and pressed Commit. The committed orbit is stored in mission state
and **reused by Slide 8's launch and Slide 11's disposal** — a low orbit will
later deorbit; a GEO choice will later need a graveyard orbit.

**Failure / reset.** No wrong answer, but each choice carries a stated
consequence card, and a deliberately bad match (e.g. a weather-imaging payload
at GEO) draws a gentle flag from AIRA rather than a block. `R` clears the
commitment.

**What it teaches.** Altitude is a trade, not a ranking. Higher is not better —
it is wider, slower and further. Students feel the trade because the four
readouts move against each other in real time under their own hand.

---

## Animation Timeline

```
0.0s   B0 — LEO band draws outward from Earth's surface
1.3s   MEO band draws — camera pulls back to keep it in frame
2.6s   GEO band draws — the size jump lands here
4.0s   B1 — four family exemplars fade in at their altitudes, staggered
6.0s   Each exemplar's coverage cap flashes once on the surface
9.0s   B2 — question card
  ⏸    HOLD — class discussion
       B3 — dial slides in from the right, STELLAR-1 becomes grabbable
  ⏸    HOLD — learner explores all three shells
       B4 — Commit
+0.5s  B5 — orbit locks, path draws as a full ellipse
+2.0s  Coverage footprint sweeps across the surface
+4.0s  Transition
```

---

## On-Screen Text

**B0 — shell labels**

> LOW EARTH ORBIT · 400–1,200 km
> MEDIUM EARTH ORBIT · ~20,000 km
> GEOSTATIONARY ORBIT · ~36,000 km

**B1 — family labels**

> COMMUNICATION · NAVIGATION · WEATHER & OBSERVATION · SCIENCE

**B2**

> # WHERE SHOULD STELLAR-1 LIVE?
> *Every orbit gives something and takes something away.*

**B5**

> **Orbit selected.** STELLAR-1 will fly in {chosen orbit}.

---

## AIRA Dialogue

**B1:** "Four families. Same idea, four very different machines."

**B3, first drag:** "Watch the four numbers. They don't all improve together."

**B3, at GEO:** "From up here it can see nearly half the planet — but the signal
takes eight times longer to arrive."

**B3, on a mismatched choice:** "It'll work. But is that the best place for the
job we gave it?"

---

## Trainer Script

**At B2:** "Higher up means it can see more of Earth. So why doesn't everything
just go as high as possible?"

Let the class argue before opening the dial. The delay readout is the answer
they usually miss.

**During B3:** hand the drag to a student. Ask them to find the orbit where the
satellite appears to stop moving over one spot, and ask why that is useful.

---

## HUD

Right edge: the altitude dial with three shell markers and an explored tick on
each. Left: four live readouts. Bottom-right: Commit, disabled until all three
shells have been visited.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Readouts | icons only (near/far, fast/slow) | rounded numbers | exact values + units |
| `depth.orbitalMath` | off | off | **on** — period and velocity shown |
| Families | 3 (comms, weather, navigation) | 4 as written | 4 + elliptical science orbit explained |
| Delay readout | omitted | "slower" / "faster" | milliseconds round-trip |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 90 |
| Triangles | ≤ 200 k |
| Shells | 3 draws, additive, no depth write |
| Footprint | single projected decal pass |

---

## Continuity Notes

**The committed orbit persists.** It is written into mission state at B4 and
read by:

- **Slide 8** — launch profile and burn duration
- **Slide 9** — pass length and contact windows
- **Slide 11** — whether disposal is a deorbit burn or a graveyard orbit

This is the first slide where the learner's decision changes later slides. That
thread is what turns the mission from a sequence into a story.
