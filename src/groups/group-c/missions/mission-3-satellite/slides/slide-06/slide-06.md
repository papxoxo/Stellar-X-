# Slide 06 — Built in India

**Time:** 3:45–4:30 · **Core idea:** The Indian satellite ecosystem

---

## Learning Goal

The satellite stops being abstract and becomes local. Everything the students
have just built is something people do, in places they can name, a few hundred
kilometres from where they are sitting.

By the end the learner should know:

- India designs, builds, tests and launches its own satellites
- Specific facilities do specific jobs — design, assembly, testing, launch
- Named Indian missions and what they are for
- This is a career that exists, in their country

---

## Simulation Environment

The camera leaves the clean room and rises to a view of the Indian subcontinent
from orbit — real NASA imagery, so the coastline is genuinely recognisable.
Facility markers rise from the surface as thin light columns.

Selecting a facility descends into a stylised interior view of what happens
there, with STELLAR-1 present at the corresponding stage of its own life.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `rise` | auto | 4.0 s | Pull out of the clean room to an orbital view over India |
| B1 | `markers` | auto | 3.5 s | Four facility markers rise, named |
| B2 | `explore` | **interaction** | — | Facility map: visit each site, see what happens there |
| B3 | `timeline` | **interaction** | — | Scrub the Indian satellite timeline |
| B4 | `belongs` | auto | 4.0 s | STELLAR-1 is stamped as built here; transition to testing |

---

## Camera Sequence

**B0** — the clean-room ceiling whites out and resolves into cloud, then the
camera continues rising until the subcontinent fills frame at `[0, 0, 14]`,
tilted so the coastline reads.

**B2** — selecting a marker triggers a descent: a 2.5 s dolly down the light
column into the facility interior, framed as a shallow diorama. Backing out
reverses the same move.

**B3** — camera smoothly zooms out to a wide perspective (`[0, 5.5, 25]`) as the timeline UI opens; the entire satellite fleet revolves smoothly in 3D orbit around Earth as the timeline years (1975–2024) advance.

**B4** — slow push toward STELLAR-1 sitting on the transport cradle.

---

## 3D Assets

- **Earth** — `shared/EarthPBR.tsx`, framed on India. The NASA Blue Marble
  texture makes this shot work; recognisable geography is the point
- **Four facility markers** — light columns with a label plate:
  - **URSC, Bengaluru** — design and assembly
  - **LPSC, Valiamala / Bengaluru** — propulsion
  - **SDSC SHAR, Sriharikota** — launch
  - **ISTRAC, Bengaluru** — tracking and operations
- **Facility dioramas** — four shallow interior scenes, stylised not
  photographic: clean-room floor, engine test stand, launch pad with a vehicle
  on it, operations room with console rows
- **STELLAR-1** — appears in each diorama at the matching life stage:
  assembly (`explode={0.2}`), propulsion fit, on the pad inside a fairing
  (`fairing={0.6}`), on screens in the ops room
- **Timeline satellites** — LOD2 instances accumulating in orbit as years pass

---

## Materials & Lighting

Daylight scene, unlike most of the mission:

- **Key:** sun over the Indian Ocean, `#fff2dd`, intensity 2.6
- **Fill:** sky bounce `#a9c8f0`, intensity 0.5
- Marker columns: additive gradient, brightest at the base
- Facility interiors keep their own local lighting (clean-room white, test-stand
  sodium, pad floodlights, ops-room screen glow) so each place feels distinct
- Post: Bloom moderate, SSAO, Vignette. DoF on inside dioramas only

---

## Interactive Simulation

**Mechanic — Facility Map + Timeline Scrub.**

**Part 1 — the map (B2).** Four markers over India. Selecting one descends into
its diorama; each shows a 6–8 s looped process with STELLAR-1 in it, and a short
fact card.

| Facility | What the learner sees | Fact card |
|---|---|---|
| **URSC, Bengaluru** | STELLAR-1 partly assembled, technicians at the platform | Where Indian satellites are designed and built |
| **LPSC** | Engine on a test stand, exhaust plume, gauges climbing | Where the engines and thrusters are made and fired |
| **SDSC SHAR, Sriharikota** | Launch vehicle vertical on the pad, STELLAR-1 inside the fairing | India's spaceport — on an island off the Andhra coast |
| **ISTRAC, Bengaluru** | Console rows, a live pass on the wall screen | Where satellites are tracked and commanded after launch |

**Controls**

| Input | Result |
|---|---|
| Click a marker | Descend into that facility |
| Back / `←` | Return to the orbital map; visited markers stay lit |
| Drag the timeline | Scrub years; satellites accumulate in orbit |
| Click a timeline entry | That satellite highlights with a one-line description |

**Part 2 — the timeline (B3).** A draggable year axis. As it advances,
satellites appear in orbit above India and the count rises. Milestone entries
carry a card: Aryabhata (first Indian satellite), INSAT (communications),
IRS (remote sensing), Chandrayaan (lunar), Mangalyaan (Mars), NavIC
(navigation), and the current launch count.

**Success state.** All four facilities visited and the timeline scrubbed to the
present day. The four markers turn solid and B4 unlocks.

**Failure / reset.** No failure states — pure exploration. `R` clears visited
marks.

**What it teaches.** A satellite is not made in one place by one person. It
passes through design, propulsion, launch and operations, each a different
facility with different people — and all of them are in India. The timeline
turns "India has satellites" into a specific, countable, dated record.

---

## Animation Timeline

```
0.0s   B0 — white-out from the clean room, rise through cloud
2.5s   Subcontinent resolves, coastline sharpens
4.0s   B1 — four light columns rise from the surface, staggered 0.4 s
6.0s   Facility name plates fade in at the top of each column
7.5s   B2 — markers begin their pulse; map is live
  ⏸    HOLD — learner explores all four
       B3 — timeline axis slides in along the bottom
  ⏸    HOLD — scrub to present day
+0.5s  B4 — descend to STELLAR-1 on its transport cradle
+2.0s  "BUILT IN INDIA" plate stamps onto the shipping crate
+4.0s  Crate doors close → transition to the test facility
```

---

## On-Screen Text

**B1 — facility labels**

> **URSC · BENGALURU** — Design & Assembly
> **LPSC** — Propulsion
> **SDSC SHAR · SRIHARIKOTA** — Launch
> **ISTRAC · BENGALURU** — Tracking & Operations

**B3 — timeline header**

> **INDIAN SATELLITES** — {year} · {count} launched

**B4**

> # BUILT IN INDIA
> **STELLAR-1 is ready for testing.**

---

## AIRA Dialogue

**B1:** "Everything you just built happens in four different places."

**B2, on Sriharikota:** "An island, on the east coast — so that rockets fly out
over the sea, not over people."

**B3:** "Every one of these was somebody's first day at work."

**B4:** "Built. Not yet trusted. That comes next."

---

## Trainer Script

**At B2:** "Has anyone here been to any of these cities? Bengaluru is a
two-hour flight from most of the country. This isn't far away."

**At B3:** "Aryabhata went up in 1975. Ask your grandparents what they were
doing that year."

**Closing:** "It's built. Would you launch it now? What if it breaks on the way
up?" — hands into Slide 7.

---

## HUD

Top-left mission chip. Top-right beat pips. Bottom: timeline axis during B3.
Right edge: facility visit checklist, 0/4.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Facilities | 2 (build, launch) | 3 | all 4 |
| Timeline | 3 milestones | 5 milestones | full timeline + launch count |
| Fact cards | one line | two lines | adds role/discipline ("thermal engineer") |
| Careers callout | omitted | omitted | shown — the roles that work at each site |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 100 |
| Triangles | ≤ 220 k |
| Dioramas | only the active one is mounted; others unmount on exit |
| Timeline satellites | instanced, LOD2, single draw |

Dioramas must mount and unmount, not all-load. Four interiors resident at once
would blow the budget on its own.

---

## Continuity Notes

STELLAR-1 appears inside three of the four dioramas at the exact life stage that
facility corresponds to — this is a preview of slides 7, 8 and 9, and it should
read as such.

The shipping crate that closes at B4 is the same crate that opens at the start
of Slide 7. Match the geometry and the lighting on the cut.
