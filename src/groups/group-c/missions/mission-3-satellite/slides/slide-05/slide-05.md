# Slide 05 — Body & Brain

**Time:** 3:15–3:45 · **Core idea:** Bus vs Payload

---

## Learning Goal

The shortest slide in the mission, and the sharpest single idea in it. Every
satellite splits into two halves: the part that does the job, and the part that
keeps the satellite alive so it can do the job.

By the end the learner should understand:

- **Payload** — the instrument the mission exists for
- **Bus** — power, structure, computer, propulsion, thermal, communications
- The bus is broadly the same across very different satellites; the payload is
  what makes each one different
- Change the payload, change the mission

---

## Simulation Environment

Still the clean-room bay from Slide 4, same lighting, same platform. STELLAR-1
is assembled. The camera has not moved between slides — this is a continuation,
not a new location, and the transition should feel like a single unbroken take.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `split` | auto | 4.0 s | The satellite separates into two clusters: bus and payload |
| B1 | `name` | auto | 4.0 s | Each half is named and colour-coded |
| B2 | `sort` | **interaction** | — | Learner sorts every component into BUS or PAYLOAD |
| B3 | `swap` | **interaction** | — | Swap the payload; watch the mission change, bus unchanged |
| B4 | `settle` | auto | 3.0 s | Satellite reassembles with the learner's chosen payload |

---

## Camera Sequence

**B0** — holds the Slide 4 end framing, then a slow lateral truck as the two
clusters separate left (bus) and right (payload). `explode={0.35}` with
`section` set — a partial, readable split, not a full disassembly.

**B2** — static working view. Both clusters visible, sorting bins along the
bottom.

**B3** — a short push toward the payload mount as each swap lands, then back.

**B4** — slow orbit around the reassembled satellite, ending on the payload.

---

## 3D Assets

- **Assembly bay** — unchanged from Slide 4, reused, not re-declared
- **STELLAR-1** — `shared/Stellar1.tsx` with `explode={0.35}`,
  `section={'bus' | 'payload'}`. **The `section` prop exists for this slide.**
- **Alternative payloads** for B3, each a distinct instrument head that mounts to
  the same interface ring:
  - 📷 **Optical camera** — imaging Earth's surface
  - 🌦️ **Weather radiometer** — atmosphere and cloud sounding
  - 📡 **Communications transponder** — relaying signals
  - 🔭 **Space telescope** — pointed away from Earth
- **Sorting bins** — two labelled receiving zones with counters

---

## Materials & Lighting

Identical rig to Slide 4 (clean-room area lights, floor bounce, cool window
rim). No change — the visual continuity is what tells students they are still
looking at the same machine.

Colour coding, applied as a rim-light tint rather than a material swap so the
real materials stay visible:

- **BUS** — cool cyan `#00d4ff`
- **PAYLOAD** — warm amber `#ffa726`

Post: Bloom low, SSAO strong, Vignette light. No DoF.

---

## Interactive Simulation

**Mechanic — Bus / Payload Sorter, then Payload Swap.**

**Part 1 — Sort (B2).** Nine component chips sit in a row. The learner drags
each into the BUS bin or the PAYLOAD bin. **Hovering a chip highlights that
exact part on the 3D model** — this is the feature that makes it a simulation
rather than a quiz, because students see the physical object they are
classifying.

| Component | Correct bin |
|---|---|
| Solar panels | BUS |
| Battery | BUS |
| On-board computer | BUS |
| Thrusters + propellant | BUS |
| Structure + thermal blanket | BUS |
| Reaction wheels + star tracker | BUS |
| Communications antenna | BUS |
| **Imaging camera** | **PAYLOAD** |
| **Instrument electronics** | **PAYLOAD** |

The 7:2 ratio is the lesson and should be remarked on when the sort completes.

**Controls**

| Input | Result |
|---|---|
| Select/Active chip | Corresponding part spatially pops out (`partExplode = 1.4`) on the 3D model |
| Sort to a bin | Correct → chip locks in, section tints. Wrong → chip returns with hint |
| Complete the sort | Both clusters fully tinted; ratio card appears |

**Part 2 — Swap (B3).** The payload cluster becomes a carousel of four
instruments. Selecting one mounts it to the same interface ring.

| Payload chosen | Mission becomes | Bus |
|---|---|---|
| Optical camera | Earth imaging | unchanged |
| Weather radiometer | Weather forecasting | unchanged |
| Comms transponder | Communications relay | unchanged |
| Space telescope | Astronomy | unchanged |

Each swap shows a mission-name card changing while the bus cluster visibly does
**not** move. That contrast is the entire teaching mechanism.

**Success state.** All nine sorted, and at least two payloads tried. The chosen
payload persists into Slide 9's operations and Slide 13's design brief.

**Failure / reset.** Wrong sorts return the chip with a hint. `R` clears both
bins.

**What it teaches.** Engineers reuse the bus and change the payload. That is why
a weather satellite and a communications satellite can look almost identical
from the outside, and it is the answer to the question Slide 4 ended on.

---

## Animation Timeline

```
0.0s   B0 — section split begins; bus drifts left, payload right
4.0s   B1 — two title plates fade in above each cluster
6.0s   Colour tints wash across each cluster
8.0s   B2 — nine chips slide up from the bottom edge
  ⏸    HOLD — sorting, learner-paced
+0.5s  Ratio card: "7 parts keep it alive. 2 parts do the job."
       B3 — payload carousel replaces the chip row
  ⏸    HOLD — at least two payloads tried
+0.5s  B4 — clusters converge, satellite reassembles with the chosen payload
+3.0s  Mission name plate settles
```

---

## On-Screen Text

**B1**

> **BUS** — the body
> Power · Structure · Computer · Propulsion · Thermal · Communications
>
> **PAYLOAD** — the brain of the mission
> The instrument the satellite was built for

**B2 — ratio card**

> **7 parts keep it alive. 2 parts do the job.**

**B3**

> **SWAP THE PAYLOAD**
> *Same bus. Different mission.*

**B4**

> **STELLAR-1 · {chosen mission}**

---

## AIRA Dialogue

**B1:** "One half is the mission. The other half is everything that lets the
mission happen."

**B2, mid-sort:** "Notice how much of a satellite isn't the point of the
satellite."

**B3, on first swap:** "Watch the left side. It didn't move."

**B4:** "That's why engineers build one bus and fly it ten different ways."

---

## Trainer Script

**At B1:** "If you take the camera off a camera-satellite, is it still a
satellite? Yes. It just doesn't have a job any more."

**During B3:** "Same body, different brain. This is how one factory can build
satellites for four completely different missions."

**Closing:** "So we've designed it. Where do you think it actually gets built?"
— that hands directly into Slide 6.

---

## HUD

Bottom: chip row (B2) then payload carousel (B3). Right edge: two bin counters,
`BUS 0/7` and `PAYLOAD 0/2`. Top-left mission chip, top-right beat pips.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Chips to sort | 5 | 7 | all 9 |
| Wording | "body" / "job part" | "bus" / "payload" | "bus" / "payload" + subsystem names |
| Payload options | 2 | 3 | all 4 |
| Ratio card | omitted | shown | shown + mass fraction (%) |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 100 |
| Triangles | ≤ 300 k |
| New assets | payload heads only — bay and satellite are reused |

The cheapest slide to build: it inherits Slide 4's entire environment. Budget
the saved time into the hover-to-highlight responsiveness, which must be
instant.

---

## Continuity Notes

**Same bay, same satellite, same lighting as Slide 4.** Slides 4 and 5 are one
continuous scene split across two slides; the transition between them must not
re-fade or re-establish.

The payload chosen here is written to mission state and read by **Slide 9**
(what data it downlinks) and **Slide 13** (the starting point of the design
brief). Combined with the orbit chosen in Slide 3, the learner now owns two
decisions about their satellite.
