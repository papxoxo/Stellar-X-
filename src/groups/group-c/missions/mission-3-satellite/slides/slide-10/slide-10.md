# Slide 10 — Getting Old

**Time:** 6:45–7:45 · **Core idea:** End of mission

---

## Learning Goal

Nothing lasts. This slide gives the mission its emotional turn: the machine the
students built, tested, launched and operated begins to fail — and they have to
decide when to stop.

By the end the learner should understand:

- Satellites degrade continuously: solar output falls, fuel runs out, parts fail
- Radiation and micrometeoroids cause cumulative damage
- Fuel is finite and is spent just staying in position
- Retirement is a decision, not an event — and it must be made **while there is
  still fuel left to retire safely**

That last point is the whole slide, and it is what makes Slide 11 possible.

---

## Simulation Environment

Back in orbit, close on STELLAR-1. Earth turns below as always. But the mission
clock is now the interface: a year scrubber runs along the bottom, and dragging
it ages the satellite in real time in front of the class.

Quieter than every slide before it. Less HUD, slower camera, no urgency.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `year-12` | auto | 4.0 s | STELLAR-1 at year 12; first wear visible on close inspection |
| B1 | `systems` | auto | 5.0 s | Health panel opens: four subsystems, all degrading at different rates |
| B2 | `scrub` | **interaction** | — | The scrubber: drag through 15 years and watch it fail |
| B3 | `question` | **trainer** | — | "When should we retire it?" |
| B4 | `decide` | **interaction** | — | Learner commits to a retirement year |
| B5 | `consequence` | auto | 5.0 s | The consequence of that timing plays out |

---

## Camera Sequence

**B0** — opens exactly where Slide 9's time-lapse ended, then pushes slowly to a
close inspection distance. The push continues, imperceptibly, through the whole
slide — by B5 the satellite fills the frame.

**B2** — bound to the scrubber. Dragging the year forward keeps the camera on
the component currently changing most: solar panels early, foil in the middle,
the cracked panel late. Each is a short automatic reframe, ~0.8 s.

**B5** — depends on the decision. Retire on time → a calm, controlled attitude
with the thrusters firing. Retire too late → a slow uncommanded tumble with the
camera drifting off-axis with it.

---

## 3D Assets

- **STELLAR-1** — `shared/Stellar1.tsx`. This slide exists to drive the `wear`
  prop. Everything in `shared/STELLAR-1.md`'s wear section is visible here, up
  close, under good light:
  - Solar cells desaturating blue-violet → grey-brown
  - Micrometeoroid pits accumulating across the foil and the dish
  - MLI foil bleaching, then two corners tearing past `wear > 0.6`
  - Radiator white yellowing
  - A panel crack past `wear > 0.8`
  - A slow attitude wobble entering the idle animation
- **Earth** — `shared/EarthPBR.tsx`, unchanged; the contrast between the ageing
  machine and the unchanged planet is deliberate
- **Health panel** — four subsystem gauges as a 3D-anchored panel beside the
  satellite
- **Debris flecks** — occasional particles passing, one of which visibly strikes
  and pits the foil at a scripted moment

---

## Materials & Lighting

Same orbital rig as Slide 9, but the exposure drifts down ~15% across the slide.
Nothing announces it; the scene simply gets a little colder and a little dimmer
as the satellite ages.

The wear changes are **material changes**, not overlays — roughness, tint and
normal detail on the real materials. Under the close inspection framing, an
overlay would be obvious.

Post: Bloom low, SSAO strong, Vignette increasing slightly with `wear`. DoF on
during close inspection beats.

---

## Interactive Simulation

**Mechanic — Degradation Scrubber, then Retirement Decision.**

**Part 1 — the scrubber (B2).** A year axis from launch to year 15+. Dragging it
drives `wear` continuously. Four subsystem gauges respond, each on its own
curve:

| Subsystem | Behaviour across 15 years |
|---|---|
| **Solar power** | Falls ~2–3%/year; steeper after micrometeoroid strikes |
| **Battery capacity** | Degrades per charge cycle — ~5,500 cycles/year in LEO |
| **Propellant** | Spent on station-keeping; a straight line to empty |
| **Component health** | Step failures at random-but-seeded years; a reaction wheel fails first |

Anything the learner broke and repaired during Slide 7's testing degrades on a
slightly earlier curve. This is never announced. Students who tested carefully
get a longer-lived satellite and generally never find out why.

**Controls**

| Input | Result |
|---|---|
| Drag the year scrubber | `wear` updates live; gauges and geometry respond together |
| Click a gauge | Camera reframes on the affected component and explains it |
| Release past a failure year | The failure event plays: a wheel seizes, a panel cracks |

**Part 2 — the decision (B4).** The learner picks a retirement year on the same
axis and commits.

| Choice | What happens at B5 |
|---|---|
| **Too early** (fuel > 60%) | Controlled and safe — but years of useful mission thrown away. Cost card shown |
| **Well timed** (fuel 10–25%) | Full mission life used, enough propellant for a safe disposal manoeuvre. Best outcome |
| **Too late** (fuel < 5%) | **No fuel left to retire it.** The satellite cannot move itself. It stays where it is, uncontrolled, forever — and Slide 11 opens with the learner's own dead satellite as the problem |

**Success state.** A retirement year committed. There is no "correct" answer,
only a stated consequence — and the too-late outcome is not a failure screen but
the setup for the next slide.

**Reset.** `R` returns to year 12 and clears the decision.

**What it teaches.** Engineering decisions have a window, not an answer. Retire
early and you waste the machine; retire late and you lose the ability to retire
it at all. Students feel the squeeze because both gauges — remaining useful
life and remaining fuel — are moving in opposite directions under their hand.

---

## Animation Timeline

```
0.0s   B0 — arrive at year 12; slow push-in begins
2.0s   First close detail: pitted foil catching the light
4.0s   B1 — health panel unfolds beside the satellite
6.0s   Four gauges populate with their current year-12 values
9.0s   B2 — year scrubber slides in along the bottom
  ⏸    HOLD — learner drags through the years
       (per year: wear updates continuously; failure events at
        seeded years interrupt with a 1.5 s reframe)
       B3 — question card; scrubber stays live
  ⏸    HOLD — class discussion
       B4 — retirement marker becomes draggable on the same axis
  ⏸    HOLD — until committed
+0.5s  B5 — consequence sequence plays
+5.0s  Transition — camera pulls back, other dead satellites become
       visible in the same orbital band
```

---

## On-Screen Text

**B1 — health panel**

> **SOLAR POWER** {n}% · **BATTERY** {n}% ·
> **PROPELLANT** {n}% · **COMPONENT HEALTH** {n}%

**B2 — failure toasts**

> Reaction wheel 2 seized · Micrometeoroid impact — panel B ·
> Thermal blanket degraded · Solar array output below 70%

**B3**

> # WHEN SHOULD WE RETIRE IT?
> *It still works. It just doesn't work as well.*

**B5 — outcome cards**

> **Retired early.** Safe — but {n} years of mission left unused.
> **Well judged.** Full life used, and enough fuel to move it safely.
> **Too late.** No propellant left. STELLAR-1 cannot move itself again.

---

## AIRA Dialogue

**B1:** "Twelve years. It's still doing its job. It's just doing it a little
worse every day."

**B2, on the first failure:** "It has three more wheels. It can lose that one."

**B2, past year 13:** "Watch the fuel line, not the power line. Power decides
how well it works. Fuel decides whether we can ever move it again."

**B5, too late:** "It'll keep going around. For a very long time. In everyone's
way."

---

## Trainer Script

**At B3:** "It still works. Solar power is down to sixty percent, one wheel is
dead, but it's still sending back data every day. Would you switch it off?"

Let the class argue. Someone will say "no, it still works" — that is the honest
instinct, and the fuel gauge is the counter-argument.

**Before B4:** "Here's the trap. To retire a satellite safely, you need fuel to
move it. If you wait until it's completely useless, you've also waited until you
can't move it."

---

## HUD

Bottom: the year scrubber, running the full width — it is the interface for the
whole slide. Right: four subsystem gauges. Deliberately sparse everywhere else;
this slide is quieter than the ones around it.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Gauges | 2 (power, fuel) | 3 | all 4 |
| Failure events | 1 | 2 | 4, seeded |
| Slide 7 repair carry-over | off | off | **on** |
| Outcome framing | "time for a rest" | as written | as written + the disposal-fuel calculation |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 85 |
| Triangles | ≤ 260 k — LOD0 close inspection |
| Wear detail | one masked detail layer, no extra geometry |
| Panel crack | geometry variant swapped once at `wear > 0.8`, not per-frame |

The scrubber updates `wear` every frame while dragging. All wear response must
be shader-side; a geometry rebuild per frame will stall.

---

## Continuity Notes

**This is the payoff of the continuity contract.** The satellite ageing here is
the same instance the class assembled in Slide 4 and flew in Slide 8. If it were
a different model, the whole emotional turn of the slide would collapse.

The retirement year and remaining propellant are written to mission state and
**directly determine what Slide 11 offers**: a satellite retired with fuel can
be disposed of properly; one retired too late cannot, and becomes the debris
problem the next slide is about.
