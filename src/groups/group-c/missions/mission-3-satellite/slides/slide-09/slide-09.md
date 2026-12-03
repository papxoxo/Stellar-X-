# Slide 09 — Daily Life

**Time:** 6:00–6:45 · **Core idea:** Satellite operations

---

## Learning Goal

Launch is the famous part. This is the part that lasts fifteen years. The
mission is not the launch — the mission is every quiet orbit after it.

By the end the learner should understand:

- A satellite is worked, daily, by people on the ground
- Contact happens only during short passes over a ground station
- Power is a budget: sunlight charges, eclipse drains
- Data must be captured, stored and downlinked in a limited window
- Pointing is an active, continuous job

---

## Simulation Environment

Split attention between two places, both live at once: STELLAR-1 in orbit above
Earth, and the ISTRAC operations room from Slide 6 shown as a HUD-integrated
console rather than a separate scene.

Earth turns beneath. The ground station's coverage cone sweeps. The satellite
crosses in and out of contact, in and out of sunlight. Everything is on a clock.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `orbit` | auto | 4.0 s | STELLAR-1 working, Earth turning beneath, one full orbit shown |
| B1 | `cycle` | auto | 5.0 s | Day/night terminator crossing; power and thermal states shift |
| B2 | `question` | **trainer** | — | "How long can we talk to it each day?" |
| B3 | `ops` | **interaction** | — | Ground station ops: capture, store, point, downlink, survive eclipse |
| B4 | `routine` | auto | 4.0 s | Time-lapse: hundreds of orbits, the same routine, years passing |

---

## Camera Sequence

**B0** — a full orbit compressed to 4 s, camera holding a fixed inertial frame
so Earth rotates under the orbital track. The track draws behind the satellite
as a fading ribbon.

**B1** — follows STELLAR-1 into eclipse. As it crosses the terminator, the
lighting change is the shot: sunlit gold to Earth-lit blue to near-black with
only status LEDs. Then sunrise over the limb, hard and sudden.

**B3** — a working three-quarter chase view, satellite at frame left, Earth
below, ground station marked on the surface with its coverage cone. Camera
tracks the pass; it does not cut.

**B4** — pulls back as the time-lapse accelerates, orbital track building into a
dense woven shell around Earth.

---

## 3D Assets

- **Earth** — `shared/EarthPBR.tsx`. The night texture matters here: the
  terminator crossing is the beat, and city lights coming up under the satellite
  are what make it land
- **STELLAR-1** — `shared/Stellar1.tsx`, `deploy={1}`, `scanning={true}` during
  captures. Solar panels track the sun; the high-gain dish gimbals to follow the
  ground station — both are visible, continuous, and driven by the simulation
  state, not by a loop
- **Ground station** — dish on the surface at Bengaluru, physically slewing to
  track the pass, with a coverage cone projected to the horizon
- **Orbital track ribbon** — fading trail behind the satellite
- **Data packets** — travelling along the downlink beam during contact
- **Eclipse shadow volume** — Earth's umbra as a soft cone, visible from outside

---

## Materials & Lighting

The lighting *is* the simulation on this slide:

- **Sunlit:** full sun key `#fff4e6` at 3.0, Earth-blue fill from below
- **Terminator:** key falls off over ~2 s; a warm orange rim as the satellite
  passes the day/night line
- **Eclipse:** key at zero. Only Earth-shine `#2a4a7f` at 0.15, status LEDs, and
  the faint glow of the city lights below. STELLAR-1 must be barely visible —
  that darkness is the point of the power budget
- **Sunrise:** key returns hard over 0.6 s with a bright limb flare

Post: Bloom moderate, SSAO, Vignette. DoF off — both the satellite and the
ground track need to stay readable.

---

## Interactive Simulation

**Mechanic — Ground Station Operations.**

The learner runs one full orbit as the operator. Four systems compete for a
limited power and time budget.

| System | Control | Constraint |
|---|---|---|
| **Payload capture** | Arm the instrument over a target | Only works over the target; draws power |
| **Data storage** | Fills as capture runs | Finite; full storage stops capture |
| **Antenna pointing** | Slew the dish toward the ground station | Must be aligned before the pass opens |
| **Downlink** | Transmit during the pass | High power draw; only during the contact window |
| **Power** | Battery charges in sun, drains in eclipse | Never let it hit zero |

**The orbit runs on a clock:**

```
Sunlight ──────────────► Terminator ──► Eclipse (35 min) ──► Sunrise
              │                                    │
        target pass                          ground station pass
        (capture window)                     (downlink window, ~9 min)
```

**Controls**

| Input | Result |
|---|---|
| Click **Arm Payload** over the target | Capture runs; storage fills; `scanning` animation plays |
| Drag the **antenna** | Dish slews; alignment indicator turns green when locked |
| Click **Downlink** during a pass | Data drains from storage to the ground; packets animate down the beam |
| Watch the **battery** | Everything costs power; eclipse means no recharge |

**Success state.** One complete orbit with: data captured over the target, the
antenna aligned before the pass opened, storage emptied during the pass, and the
battery never below 20%. A pass score is shown.

**Failure states, all recoverable:**

- **Battery hits zero** → the satellite safe-modes: everything shuts down, the
  craft goes dark and tumbles slowly, and the learner waits through the next
  sunlit arc for it to reboot. Dramatic and instructive, costs one orbit
- **Antenna not aligned when the pass opens** → the window is missed; data waits
  for the next orbit and storage fills further
- **Storage full** → capture stops; the target passes unphotographed

**Reset.** `R` restarts the orbit at sunrise with a full battery.

**What it teaches.** A satellite is not automatic. Somebody chooses, every
orbit, what it spends its power and its nine minutes of contact on. The contact
window being *short* is the fact that surprises students most — and it comes
from the orbit they chose in Slide 3, so a GEO choice gives permanent contact
while a LEO choice gives nine minutes.

---

## Animation Timeline

```
0.0s   B0 — one full orbit in 4 s, track ribbon drawing
4.0s   B1 — approach to terminator; sun key begins to fall
5.5s   Terminator crossing: gold → blue → dark; city lights rise below
8.0s   Eclipse; only status LEDs remain
9.0s   B2 — question card
  ⏸    HOLD — class estimates the contact window
       B3 — ops console slides in; the orbit clock starts
  ⏸    HOLD — one full orbit, learner-operated
+0.5s  B4 — pass score card
+1.5s  Time-lapse begins; orbits accelerate, track shell densifies
+3.0s  Year counter climbs: 1 … 5 … 10
+4.0s  Slows on year 12 — first hint of ageing → Slide 10
```

---

## On-Screen Text

**B2**

> # HOW LONG CAN WE TALK TO IT?
> *Each day. In total.*

**B3 — console**

> POWER % · STORAGE % · ANTENNA · CONTACT WINDOW mm:ss · ORBIT PHASE

**B3 — event toasts**

> Target acquired · Pass opening in 60 s · Downlink complete ·
> Entering eclipse · SAFE MODE — power exhausted

**B4**

> **12 YEARS. 60,000 ORBITS. THE SAME ROUTINE.**

---

## AIRA Dialogue

**B2:** "Guess before we start. All day? An hour?"

**B3, first pass:** "Nine minutes. That's your whole conversation for this
orbit. Point the dish *before* it opens, not during."

**B3, on safe mode:** "It's not broken. It's asleep, and it will wake up in
sunlight. But you lost the orbit."

**B4:** "Sixty thousand times around. Nothing up there is dramatic for very
long."

---

## Trainer Script

**At B2:** "It goes around Earth every 90 minutes. How much of that time do you
think we can actually talk to it?"

Most classes guess far too high. The nine-minute answer is the hook.

**During B3:** give one student power, one storage, one the antenna. Make them
negotiate. That negotiation *is* satellite operations.

---

## HUD

Left: power and storage bars, always visible. Right: orbit phase wheel showing
sun/eclipse and the position of both windows. Bottom: system controls. Top:
contact window countdown, which turns amber at 60 s.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Systems managed | 2 (capture, downlink) | 3 | all 4 + pointing |
| `depth.powerBudget` | off — power never runs out | off | **on** — full battery model |
| Eclipse | shown, no consequence | shown, power drains slowly | full drain, safe mode possible |
| Pass length | generous | realistic | from the Slide 3 orbit choice |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 95 |
| Triangles | ≤ 210 k |
| Track ribbon | single dynamic line, capped point count |
| Time-lapse shell | switches to an instanced static shell above 50 orbits |

The B4 time-lapse must not simulate every orbit — it swaps to a pre-built
instanced shell once past 50.

---

## Continuity Notes

This is the first slide where STELLAR-1's animation is **driven by simulation
state** rather than by an authored loop: panels track the real sun vector, the
dish points at the real ground station. That responsiveness is what makes the
satellite feel operated rather than displayed.

The orbit chosen in Slide 3, the payload chosen in Slide 5, and the insertion
accuracy from Slide 8 all feed this slide directly.

The B4 time-lapse ends at year 12 with the first visible wear (`wear≈0.15`),
handing straight into Slide 10.
