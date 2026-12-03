# Slide 13 — Mission Control Challenge

**Time:** 9:30–10:00 · **Core idea:** The engineering decision

---

## Learning Goal

The assessment, disguised as a job. Students are handed a mission brief and
30 seconds of constrained choices, and everything they learned in the previous
twelve slides is what makes the choices tractable.

By the end the learner should be able to:

- Read a mission requirement and turn it into design decisions
- Choose an orbit and a payload that match the job
- Work inside a budget where every choice costs something
- Defend the choice out loud

---

## Simulation Environment

The ISTRAC operations room from Slide 6, now occupied by the learner. Console
rows, a wall of screens, a live Earth on the main display. A brief arrives on
screen with a timer.

The framing is deliberately not a quiz screen. It is a workplace, and the class
has been given a job.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `brief` | auto | 5.0 s | A mission brief arrives; requirements print onto the wall screen |
| B1 | `design` | **interaction** | — | The learner configures a satellite against constraints |
| B2 | `review` | **interaction** | — | Design review — the simulation checks it against the brief |
| B3 | `fly` | auto | 8.0 s | The design is launched and flown; it works, or it doesn't |
| B4 | `debrief` | **trainer** | — | Result, scoring, and the class defends its choices |

---

## Camera Sequence

**B0** — enters the ops room over the learner's shoulder, moving toward the wall
screen as the brief prints.

**B1** — settles at the console. The room stays visible and alive behind the
interface — engineers moving, screens updating — so the work feels situated.

**B3** — leaves the room entirely: a compressed flight sequence reusing Slide 8's
ascent camera and Slide 9's operations camera at speed. Eight seconds, cut to
the beats of the brief's requirements being met or missed.

**B4** — returns to the ops room for the result on the wall screen.

---

## 3D Assets

Almost entirely reused, which is what makes a 30-second slide affordable:

- **Ops room** — from Slide 6, now the full environment rather than a diorama
- **STELLAR-1 configurator** — `shared/Stellar1.tsx` rebuilding live as the
  learner changes payload, panel size and propellant. The satellite on the
  centre screen **is** the design; it changes as they work
- **Payload options** — the four instrument heads from Slide 5
- **Orbit shells** — from Slide 3, on the wall display
- **Flight sequence** — Slides 8 and 9 assets, compressed

---

## Materials & Lighting

Ops-room interior: screen glow as the dominant light source, `#4a9eff`, plus low
warm overheads `#ffd9a0`. Faces and consoles lit from below by their displays.

The configurator satellite is lit separately, on a neutral studio rig inside its
display volume, so it stays readable regardless of the room's dimness.

Post: Bloom on the screens (threshold 0.55), SSAO, Vignette. DoF on the room
behind the console during B1.

---

## Interactive Simulation

**Mechanic — Full Design Brief.**

A mission requirement arrives. The learner has a budget and four decisions.

**The brief** (one of several, drawn at random so the slide replays well):

> **BRIEF 01 — FLOOD WARNING**
> Kerala needs flood warnings during monsoon. Detect rising water across the
> whole state, twice daily, and get the data to the district office within one
> hour.

> **BRIEF 02 — FISHING FLEET**
> Fishing boats 200 km offshore need weather warnings and a way to call for
> help. Continuous coverage, low-cost terminals.

> **BRIEF 03 — CROP HEALTH**
> Farmers need to know which fields are stressed, field by field, once a week
> through the growing season.

**The four decisions**

| Decision | Options | Trade |
|---|---|---|
| **Orbit** | LEO / MEO / GEO | Detail and delay vs coverage and revisit rate |
| **Payload** | Optical camera / radiometer / transponder / radar | What it can actually see, and through what |
| **Power** | Small / medium / large arrays | Capability vs mass and cost |
| **Propellant** | Minimum / nominal / generous | Mission lifetime vs mass, and whether disposal is possible |

**Constraints** — mass, power and cost budgets, all three visible and all three
tightening as choices are made. A generous propellant load leaves less mass for
a large payload. A large payload demands more power, which demands bigger arrays,
which cost mass again. **The budgets are what make it engineering rather than
shopping.**

**Controls**

| Input | Result |
|---|---|
| Select any option | The configurator satellite rebuilds; all three budgets update live |
| Over budget | The offending budget bar turns red; Submit is disabled until resolved |
| **Submit for review** | B2 checks the design against the brief's requirements |
| **Fly it** | B3 runs the flight |

**Design review (B2)** — each brief requirement is checked and shown pass or
fail with a reason:

> ✓ Revisit rate — twice daily achieved at 620 km
> ✗ Data latency — GEO downlink meets 1 hour; your LEO orbit gives 4 hours
> ✓ Coverage — full state within the swath
> ✗ Disposal — insufficient propellant to deorbit within 25 years

Failed requirements can be fixed and resubmitted. Unlimited attempts. The
mission is not trying to catch anyone out.

**The flight (B3)** — the design is launched and flown, compressed to eight
seconds. Whatever failed review visibly fails in flight: a satellite with too
little power browns out in eclipse; one in the wrong orbit misses its target;
one with too little propellant is left in place at end of life, and the final
frame is the debris field from Slide 11.

**Success state.** All brief requirements met, all budgets respected, flight
completed. Scoring across four axes: **fitness for purpose, efficiency,
lifetime, and responsibility** (whether disposal was planned for).

**Reset.** `R` clears the design. A new brief can be drawn for a second run.

**What it teaches.** There is no single right answer, only designs that meet the
requirement and designs that do not. Every choice costs something taken from
somewhere else — and the disposal-responsibility score means the lesson of
slides 10 and 11 has to be designed in from the start, not bolted on.

---

## Animation Timeline

```
0.0s   B0 — enter the ops room; brief prints onto the wall screen, line by line
3.0s   Budget bars initialise: mass, power, cost
5.0s   B1 — configurator comes live; the satellite appears on the centre screen
  ⏸    HOLD — learner-paced design work
       (each change: 0.6 s satellite rebuild, budget bars animate)
       B2 — Submit; requirements check down the list, 0.4 s apart
  ⏸    HOLD — fix and resubmit as needed
       B3 — Fly it
+0s    Compressed launch (reusing Slide 8), 3 s
+3s    Orbit insertion, deployment, 2 s
+5s    Operations montage against the brief's requirements, 3 s
+8s    Result frame — success, or the specific failure
       B4 — score card on the wall screen
  ⏸    HOLD — class defends its design
```

---

## On-Screen Text

**B0**

> # MISSION CONTROL CHALLENGE
> **INCOMING BRIEF** — {brief title}

**B1**

> ORBIT · PAYLOAD · POWER · PROPELLANT
> MASS {n}/{max} kg · POWER {n}/{max} W · COST {n}/{max}

**B2**

> **DESIGN REVIEW** — {n}/{n} requirements met

**B4 — score card**

> **FITNESS FOR PURPOSE** {n}/25
> **EFFICIENCY** {n}/25
> **LIFETIME** {n}/25
> **RESPONSIBILITY** {n}/25
>
> **{total}/100 — {rank}**

---

## AIRA Dialogue

**B0:** "Real brief. Real constraints. Your call."

**B1, first over-budget:** "You can have it. Something else has to go."

**B2, on a failed requirement:** "It's a good satellite. It's just not the
satellite they asked for."

**B4, high responsibility score:** "You budgeted fuel to bring it home. Most
first designs don't."

**B4, closing:** "That's what the job is. Now you've done it."

---

## Trainer Script

**At B1:** "You've got three budgets and four decisions. Every single one of
them takes from the others. Argue it out."

Split the class into two teams with the same brief and compare designs at B4.
The disagreement is the assessment.

**At B4:** "Defend it. Why that orbit? Why that camera? What did you give up?"

Their answer is the real measure of whether the ten minutes worked.

---

## HUD

Main area: configurator with the satellite preview. Right: the brief's
requirements, unchecked. Bottom: three budget bars. Top-right: Submit, disabled
while over budget.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| `challenge` | `guided` | `standard` | `open` |
| Decisions | 2 (orbit, payload) | 3 | all 4 |
| Budgets | cost only | mass + cost | mass + power + cost |
| `depth.massBudget` | off | off | **on** |
| Review | hints toward the answer | states pass/fail with reasons | states pass/fail only |
| Briefs | 1, simplified | 3 | 3 + trainer can author a custom brief |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 105 |
| Triangles | ≤ 250 k |
| Configurator rebuild | swap sub-groups, never rebuild geometry |
| B3 flight | reuses Slide 8 and 9 assets at LOD1 |

The configurator must rebuild by toggling existing sub-group visibility and
scale, not by constructing new geometry — it fires on every option change and
must stay under one frame.

---

## Continuity Notes

The final appearance of STELLAR-1 — this time built to the learner's own
specification rather than the mission's.

Every earlier decision informs this one: Slide 3 taught the orbit trade, Slide 5
the bus/payload split, Slide 7 that testing costs schedule, Slide 10 that fuel
must be reserved, Slide 11 what happens when it isn't. The **responsibility**
score exists specifically so that slides 10 and 11 have consequences in the
assessment.

On completion the mission hands off to the standard completion screen: XP,
badge, and the return to the mission library.
