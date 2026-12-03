# Slide 11 — Satellite Graveyard

**Time:** 7:45–8:45 · **Core idea:** Disposal

---

## Learning Goal

The consequences slide. What students chose in Slide 10 arrives here, and the
scope widens from one satellite to everyone's.

By the end the learner should understand:

- Dead satellites do not disappear — orbits are not self-cleaning
- Low orbits are disposed of by deorbiting and burning up in the atmosphere
- High orbits are disposed of by moving to a graveyard orbit above the useful
  band
- Doing nothing creates debris that endangers every future mission
- One collision creates thousands of fragments, and those fragments cause more
  collisions

---

## Simulation Environment

Wide view of Earth surrounded by the accumulated traffic of decades: active
satellites, dead satellites, spent stages and debris, each visually distinct.
STELLAR-1 is somewhere in it, marked, at the wear state Slide 10 left it in.

The scene is genuinely crowded — not stylised-crowded — because the density is
the argument.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `crowd` | auto | 5.0 s | Pull back to reveal how much is up there; objects colour-coded |
| B1 | `arrive` | auto | 4.0 s | STELLAR-1 highlighted among them, at its final wear state |
| B2 | `question` | **trainer** | — | "It's finished. What do we do with it?" |
| B3 | `choose` | **interaction** | — | Disposal decision; each option simulated forward decades |
| B4 | `kessler` | **interaction** | — | Multiply the choice across every operator; watch the outcome |
| B5 | `rule` | auto | 5.0 s | The 25-year rule, and STELLAR-1's final state |

---

## Camera Sequence

**B0** — starts close on STELLAR-1 where Slide 10 ended, then a long continuous
pull back to `[0, 10, 70]`. The reveal works because the pull-back is slow
enough that objects keep entering frame for the full five seconds and never stop.

**B3** — each disposal option gets its own authored camera:
- **Deorbit** — follows the satellite down, tracking as it enters the
  atmosphere, ending looking up at the re-entry streak from below
- **Graveyard** — follows the climb out above GEO, ending on the quiet, sparse
  graveyard band with other retired craft drifting
- **Do nothing** — holds still while time accelerates around the motionless
  satellite

**B4** — locked wide on the full Earth as the debris simulation runs forward
decades. The camera never moves during this beat; the change in the scene is
the entire shot.

---

## 3D Assets

- **Earth** — `shared/EarthPBR.tsx`
- **Orbital population** — thousands of instanced objects across three shells,
  colour-coded and legible at a glance:
  - 🟢 **Active satellites** — working, station-keeping
  - ⚪ **Dead satellites** — intact, uncontrolled, tumbling
  - 🔴 **Debris** — fragments, spent stages, tumbling fast
- **STELLAR-1** — `shared/Stellar1.tsx` at the `wear` value carried from
  Slide 10, marked with a tracking reticle
- **Re-entry effect** — plasma sheath, ablation, fragment trail, ending as a
  bright streak seen from the ground
- **Graveyard band** — a sparse shell ~300 km above GEO with a handful of
  retired craft drifting silently
- **Collision event** — one authored collision in B4, producing an expanding
  fragment cloud that then spreads along the orbital band

---

## Materials & Lighting

Standard orbital rig. Two specific requirements:

- **Debris must catch light.** Tumbling fragments flash irregularly as their
  facets catch the sun — that flicker across thousands of objects is what makes
  the population read as *many* rather than as texture
- **Re-entry** is the only warm-lit moment in the slide: plasma orange `#ff6b35`
  as a real light source illuminating the disintegrating structure

Post: Bloom moderate, rising sharply during re-entry. SSAO. Vignette. No DoF
during B0 or B4 — everything must stay sharp for the density to read.

---

## Interactive Simulation

**Mechanic — Disposal Decision, then Consequence at Scale.**

**Part 1 — the choice (B3).** Three options. **Which are available depends on
the fuel left at retirement in Slide 10.**

| Option | Requires | What is simulated |
|---|---|---|
| **Deorbit burn** | fuel ≥ 8%, low orbit | Retrograde burn, orbit decays over weeks, re-entry and burn-up. Gone permanently. |
| **Graveyard orbit** | fuel ≥ 5%, high orbit | Climbs ~300 km above the useful band, passivated, drifts indefinitely but out of the way |
| **Do nothing** | always available | Stays exactly where it is. Simulation runs forward decades; it is still there |

If the learner retired too late in Slide 10, the first two options are visibly
**greyed out with the reason shown** — "insufficient propellant". That is the
strongest teaching moment in the mission, and it is a consequence of their own
earlier decision rather than a scripted lecture.

**Controls**

| Input | Result |
|---|---|
| Select an option | Camera takes that option's framing; the manoeuvre simulates |
| **Fast-forward** | Advances decades; the outcome of that choice accumulates |
| **Try another** | Rewinds and lets the learner compare — comparison is encouraged |

**Part 2 — the scale test (B4).** A single slider: *what fraction of all
operators dispose of their satellites responsibly?* Dragging from 0% to 100%
re-runs the debris population forward 50 years.

| Compliance | Outcome at year 50 |
|---|---|
| 0% | Debris count multiplies; a cascade begins; whole altitude bands become unusable |
| 50% | Debris grows steadily; collisions occasional but rising |
| 90% | Population roughly stable |
| 100% | Population falls as natural decay outpaces additions |

One collision is always authored in at low compliance, and its fragment cloud is
tracked forward so students see the fragments themselves go on to cause the next
collision. That chain is the point.

**Success state.** A disposal option committed, and the compliance slider taken
to both extremes.

**Reset.** `R` restores the pre-decision state.

**What it teaches.** Disposal is not tidiness, it is access. A satellite left in
orbit is a hazard to everything that comes after it, including missions that
have not been designed yet. And responsible disposal has to be planned *before
launch*, because it costs fuel that has to be budgeted from the start.

---

## Animation Timeline

```
0.0s   B0 — close on STELLAR-1; pull-back begins
1.5s   First other objects enter frame
3.0s   Density becomes obvious; colour coding resolves
5.0s   B1 — tracking reticle locks onto STELLAR-1; population count reads out
9.0s   B2 — question card
  ⏸    HOLD — discussion
       B3 — three option cards; unavailable ones greyed with reasons
  ⏸    HOLD — learner chooses, may compare
       (deorbit ~8 s · graveyard ~7 s · do-nothing ~6 s fast-forward)
       B4 — compliance slider replaces the option cards
  ⏸    HOLD — both extremes explored
+0.5s  B5 — the 25-year rule card
+2.0s  STELLAR-1's final state shown, per the learner's choice
+5.0s  Transition
```

---

## On-Screen Text

**B0**

> **OBJECTS CURRENTLY IN ORBIT**
> Active {n} · Dead {n} · Debris fragments {n}

**B2**

> # IT'S FINISHED. NOW WHAT?
> *Nothing in orbit falls down on its own. Not for a very long time.*

**B3 — option cards**

> **DEORBIT BURN** — bring it down, let the atmosphere destroy it
> **GRAVEYARD ORBIT** — move it above everything else and leave it there
> **DO NOTHING** — it stays exactly where it is

**B3 — unavailable reason**

> *Insufficient propellant. STELLAR-1 was retired too late to be moved.*

**B4**

> **IF EVERY OPERATOR DID WHAT YOU JUST DID** — {n}% compliance ·
> Year {n} · {n} tracked objects

**B5**

> **THE 25-YEAR RULE**
> A satellite must be removed from its orbit within 25 years of finishing work.

---

## AIRA Dialogue

**B0:** "Everything we've ever launched and never brought back is still up
here."

**B3, deorbit:** "It burns up on the way down. That's not a failure — that's the
plan working."

**B3, greyed out:** "We can't move it. We didn't leave ourselves the fuel."

**B4, at 0%:** "Every one of those fragments is now a bullet aimed at everything
else."

**B5:** "That's why disposal fuel gets budgeted before launch. Not after."

---

## Trainer Script

**At B2:** "It's dead. It's 36,000 kilometres away. Why is it our problem?"

**At B3, if greyed out:** "Look what happened. Back on the last slide we waited
too long, and now we've lost the ability to do anything about it. That decision
was made years earlier."

**At B4:** "Drag it to zero. Now imagine one of those red dots hits the space
station."

---

## HUD

Top-right: live population counters by category. Bottom: option cards (B3) then
the compliance slider (B4). Left: year readout during fast-forward.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Options | 2 (bring it down / leave it) | 3 | 3 + passivation explained |
| `depth.debrisModel` | off — outcomes described, not simulated | off | **on** — full propagation |
| Collision cascade | omitted | shown once | fully simulated with fragment tracking |
| 25-year rule | "we clean up after ourselves" | as written | as written + who sets it |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 60 — the population is 3 instanced draws |
| Triangles | ≤ 300 k |
| Population | ≤ 8,000 instances; tumbling on a GPU-side rotation |
| Debris propagation | precomputed keyframes at 5-year steps, interpolated |

The population must never be individual meshes. Three `InstancedMesh` draws, one
per category, with per-instance orbital elements. Propagation is precomputed —
running real orbital mechanics for 8,000 objects per frame is not viable.

---

## Continuity Notes

**This slide is where Slide 10's decision lands.** The available disposal
options are read directly from mission state. A learner who retired well gets
three choices; one who waited too long gets one, and gets told exactly why.

STELLAR-1 carries its final `wear` value from Slide 10 throughout, and whichever
disposal ending plays becomes the closing frame reused in Slide 12's life-cycle
recap.
