# Slide 12 — Complete Life Cycle

**Time:** 8:45–9:30 · **Core idea:** The big-picture recap

---

## Learning Goal

Everything the class has seen, assembled into one shape they can hold in their
head. Not a summary slide — a reconstruction the students perform themselves.

By the end the learner should be able to narrate the full life of a satellite in
order, unprompted, and explain why each stage has to come where it does.

---

## Simulation Environment

A dark, near-empty space. STELLAR-1 sits at the centre in a neutral state. Eleven
memory fragments drift around it — each a small frozen 3D vignette of a moment
from the mission, lifted from the slide it came from: the clean room, the shaker
table, the launch pad, the eclipse, the re-entry streak.

The fragments are lit from within and slowly rotating, like objects in a museum
case. They are out of order.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `gather` | auto | 5.0 s | Eleven fragments drift in and arrange around STELLAR-1, unordered |
| B1 | `task` | auto | 3.0 s | The empty timeline appears — eleven slots |
| B2 | `assemble` | **interaction** | — | Learner drags fragments into order; each snap replays its moment |
| B3 | `run` | auto | 12.0 s | The completed timeline plays through, end to end, as one film |
| B4 | `reflect` | **trainer** | — | The learner's own decisions are shown back to them |

---

## Camera Sequence

**B0** — a slow orbit around STELLAR-1 at a middle distance while the fragments
gather. Continuous, unhurried, no cuts.

**B2** — holds a working view with the timeline along the bottom and the
fragment cloud above. Each correct placement triggers a 1.2 s push into that
fragment to replay its moment, then a return. Eleven small excursions from one
stable framing.

**B3** — the timeline plays as a single continuous camera move that travels
left to right along it, passing through each vignette rather than cutting
between them. Twelve seconds, one take. This is the shot the whole mission has
been building toward.

**B4** — settles back on STELLAR-1 in its final state.

---

## 3D Assets

Nearly everything here is **reused**, which is the point — students should
recognise every fragment.

| # | Fragment | Source | State |
|---|---|---|---|
| 1 | Design & assembly | Slide 4 | clean room, `explode={0.6}` |
| 2 | Bus & payload | Slide 5 | `section` split |
| 3 | Built in India | Slide 6 | facility marker over the subcontinent |
| 4 | Vibration test | Slide 7 | shaker table, `deploy={0}` |
| 5 | Thermal test | Slide 7 | chamber, hot/cold tint |
| 6 | On the pad | Slide 8 | vehicle, floodlit |
| 7 | Ascent | Slide 8 | stage separation |
| 8 | Deployment | Slide 8 | `deploy` 0 → 1 |
| 9 | Operations | Slide 9 | downlink pass over the ground station |
| 10 | Ageing | Slide 10 | `wear={0.85}` |
| 11 | Disposal | Slide 11 | the learner's chosen ending |

- **STELLAR-1** — `shared/Stellar1.tsx`; during B3 its props animate through the
  entire range in twelve seconds: `deploy` 0→1, `wear` 0→0.9, `explode` 0.6→0
- **Fragments** — each a small volume with its own contained lighting, rendered
  into a frame; a scaled-down mount of the original scene, not a screenshot

---

## Materials & Lighting

Neutral gallery lighting on STELLAR-1 — soft key from above, cool fill, so the
centre object reads without belonging to any one earlier scene.

Each fragment keeps **its own original lighting**, contained within its volume.
That is what makes the cloud read as eleven different places rather than eleven
objects in one room: the clean-room fragment is white and flat, the launch
fragment is orange and hard, the eclipse fragment is nearly black.

Post: Bloom moderate, SSAO, Vignette strong (the surrounding darkness frames the
gallery). DoF on during B0 and B2, off during B3 so the full timeline stays
readable.

---

## Interactive Simulation

**Mechanic — Timeline Reassembly.**

Eleven stages, eleven slots in causal sequence. All 11 remaining stages are rendered in a scrollable options panel on the right so Stage 1 ("Design & Assembly") and every stage are immediately accessible to select.

**Controls**

| Input | Result |
|---|---|
| Click a stage option | Correct → stage fills next slot in timeline, plays placement sound. Wrong → displays hint card |
| Hover a stage | Highlights stage option button |
| Complete all eleven | Full 12-second life cycle film plays through |

**Ordering rules.** Some adjacent pairs are genuinely interchangeable (the two
tests can go either way) and both orders are accepted. Others are strictly
ordered and the simulation says why on a wrong attempt:

- Testing must come before launch — *"we can't test it once it's up there"*
- Deployment must come after fairing jettison — *"the panels can't unfold inside
  the rocket"*
- Disposal must come after ageing — *"we retire it when it stops being useful"*

**Success state.** All eleven placed. B3's twelve-second run plays. A completion
card names the full cycle.

**Failure / reset.** Wrong placements cost nothing but a hint. After two failures
on the same fragment, the two valid slots are outlined. `R` scatters them again —
which is what makes this replayable with a second group.

**What it teaches.** Sequence is causal, not arbitrary. Each stage exists
because of the one before it. Students who can rebuild the order can explain the
engineering, and the wrong-placement hints teach more than the correct ones.

---

## Animation Timeline

```
0.0s   B0 — fragments drift in from the dark, staggered 0.35 s apart
3.0s   They settle into a slow orbiting cloud around STELLAR-1
5.0s   B1 — the eleven-slot timeline draws in along the bottom
8.0s   B2 — fragments become grabbable
  ⏸    HOLD — learner-paced reassembly
       (per correct placement: snap, 1.2 s replay, return)
+0.5s  B3 — camera moves to the head of the timeline
+1.0s  The run begins: one continuous 12 s pass through all eleven stages,
       STELLAR-1's props animating through their full range as it travels
+13.0s Camera settles on the final state
       B4 — decision recap card
  ⏸    HOLD — trainer-led reflection
```

---

## On-Screen Text

**B1**

> # THE LIFE OF A SATELLITE
> *Put it back in order.*

**B2 — wrong-placement hints**

> We can't test it once it's up there.
> The panels can't unfold inside the rocket.
> We retire it when it stops being useful.

**B3 — stage labels, appearing as the camera passes each**

> DESIGN · BUILD · TEST · LAUNCH · DEPLOY · OPERATE · AGE · RETIRE · DISPOSE

**B4 — decision recap**

> **YOUR STELLAR-1**
> Orbit: {slide 3} · Payload: {slide 5} · Tests passed: {slide 7} ·
> Insertion: {slide 8} · Retired: year {slide 10} · Disposal: {slide 11}

---

## AIRA Dialogue

**B1:** "Eleven moments. You were there for all of them."

**B2, on a wrong placement:** "Think about what has to be true before that can
happen."

**B3:** "Design to disposal. Every satellite ever flown has followed this same
shape."

**B4:** "And every one of those was your call."

---

## Trainer Script

**At B2:** hand out fragments around the class — eleven students, one each. Ask
each to argue for where theirs goes before placing it.

**At B4:** "Look at your choices. Would you make the same ones again?"

This is the reflection beat, and it should be allowed to run long if the class
is talking. Slide 13 is short by design so that this one can overrun.

---

## HUD

Bottom: the eleven-slot timeline, filling as the learner works. Top-right: a
`{n}/11` counter. Minimal otherwise — the fragments are the interface.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Fragments | 6 (build, test, launch, work, age, dispose) | 8 | all 11 |
| Ordering strictness | any plausible order accepted | key pairs enforced | full causal ordering |
| Decision recap | omitted | 3 decisions | all 6 decisions |
| Stage labels | simple verbs | as written | adds the industry term for each phase |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 110 |
| Triangles | ≤ 280 k |
| Fragments | ≤ 3 fully-lit at once; the rest render at reduced LOD |
| B3 run | fragments stream in and out as the camera passes |

Eleven vignettes cannot all be live at full detail. Only fragments within the
camera's frustum plus one either side are fully mounted; the rest are simplified
proxies.

---

## Continuity Notes

This slide is only possible because of the continuity contract. Every fragment
is the **same STELLAR-1 instance** at a different parameter state, and the
twelve-second run at B3 is literally one component animating `deploy`, `explode`
and `wear` across their full ranges.

If STELLAR-1 had been redrawn per slide, B3 would be a slideshow instead of a
single continuous shot — and B3 is the emotional close of the mission.
