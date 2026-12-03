# Slide 07 — Testing

**Time:** 4:30–5:15 · **Core idea:** Surviving launch and space

---

## Learning Goal

The satellite is built. It is not yet trusted. This slide is about why space
hardware is tested to destruction on the ground — because there are no repairs
after launch.

By the end the learner should understand:

- Launch is violent: shaking, noise, acceleration
- Space is hostile: vacuum, +120 °C in sun and −150 °C in shadow, radiation
- Every satellite is tested harder than it will ever be used
- A failure found on the ground is cheap; a failure in orbit is permanent

---

## Simulation Environment

A test facility: a large windowless hall with a shaker table, a thermal-vacuum
chamber with a heavy circular door, an anechoic chamber lined with foam wedges,
and an EMI test cell. STELLAR-1 rides a transport cradle between them.

Instrumentation everywhere — accelerometers taped to the structure, thermocouple
wires, cameras behind glass, a control booth with engineers watching.

The tone shifts from the bright optimism of the clean room to something tense
and industrial.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `arrive` | auto | 3.0 s | Crate opens; STELLAR-1 rolls into the test hall |
| B1 | `brief` | auto | 4.0 s | Four test stations introduce themselves |
| B2 | `question` | **trainer** | — | "What could destroy it on the way up?" |
| B3 | `test` | **interaction** | — | The chamber: run all four tests, read the results |
| B4 | `verdict` | auto | 4.0 s | Test certificate; flight clearance granted |

---

## Camera Sequence

**B0** — the crate doors from Slide 6 open toward camera; a match cut on the
crate interior. Cradle rolls forward, camera tracking alongside at wheel height.

**B1** — a single continuous crane move past all four stations, each lighting as
it is passed. One take, no cuts.

**B3** — each test has its own authored camera:
- **Vibration** — locked-off tripod shot; the camera does not move while
  everything in frame shakes. This contrast is what sells the violence
- **Thermal-vacuum** — through the chamber's circular window, slight lens
  distortion at the edges
- **Acoustic** — wide, from behind the foam wedges, camera trembling slightly
- **EMI** — close on the antenna, with a spectrum readout overlaid

**B4** — slow rise above the cradle as the certificate stamps.

---

## 3D Assets

- **Test hall** — concrete floor with painted lane markings, overhead crane
  rails, cable trays, warning beacons, a control booth with lit windows and
  engineer silhouettes
- **Shaker table** — heavy steel table on isolators, hydraulic actuators
- **Thermal-vacuum chamber** — cylindrical, ~4 m, heavy hinged door with radial
  clamps, viewport, cryo lines with visible frost
- **Anechoic chamber** — blue-grey foam wedge array, horn speakers
- **EMI cell** — copper mesh walls, antenna mast, spectrum display
- **STELLAR-1** — `shared/Stellar1.tsx`, `deploy={0}` (stowed for launch
  configuration — this is the first time students see it folded), instrumented
  with accelerometer pads and thermocouple wire
- **Instrumentation** — wire runs, sensor pads, a rack of live plotting screens

---

## Materials & Lighting

Industrial, unglamorous:

- **Key:** overhead high-bay lamps, `#f0f4f8`, hard-ish shadows, intensity 2.0
- **Fill:** concrete bounce, `#c8ccd0`, intensity 0.35
- **Accent:** amber warning beacons rotating during active tests, `#ff9800`
- Thermal test drives an **emissive tint on STELLAR-1 itself**: hot cycle pushes
  the material toward orange incandescence, cold cycle toward pale blue with
  frost accumulation on the foil
- Post: Bloom moderate, SSAO strong, Vignette. Motion blur during vibration only

Frost is a real material change on the MLI foil (roughness up, a white masked
layer), not an overlay.

---

## Interactive Simulation

**Mechanic — Test Chamber.**

Four tests. The learner runs each, sets its intensity, and reads the result.
**All four must pass before launch is permitted** — this is the first gate in
the mission with a genuine fail state.

| Test | What it simulates | Control | Live readout |
|---|---|---|---|
| **Vibration** | Rocket shaking during ascent | Frequency sweep 5 → 2000 Hz | g-force, resonance peaks |
| **Thermal-vacuum** | Sun/shadow cycling in vacuum | Cycle between −150 °C and +120 °C | Component temperatures, pressure |
| **Acoustic** | Sound pressure at liftoff | Level up to 145 dB | dB, panel deflection |
| **EMI** | Systems interfering with each other | Power up subsystems together | Signal integrity, noise floor |

**Controls**

| Input | Result |
|---|---|
| Select a station | Cradle moves there; camera takes that test's framing |
| Drag intensity slider | Test level rises; the model responds live |
| **Run** | Test executes over 6–8 s with live plotting |
| Pass | Green stamp on the test card; station marked complete |
| Fail | The failure is shown physically, then a repair prompt |

**Failure is real and instructive.** Each test has a threshold beyond which a
specific component fails visibly:

- Vibration past resonance → a solar panel hinge cracks; the panel hangs loose
- Thermal past limit → the battery overheats; its indicator goes red
- Acoustic past 150 dB → a dish deforms
- EMI with everything powered → the antenna's signal drowns in noise

On failure: the component is highlighted, AIRA explains what broke and why, and
a **Repair & Retest** button restores it. Repairs cost simulated time, shown on
a schedule bar. Students can fail every test and still proceed — but the
schedule bar carries their record into Slide 13's design brief.

**Success state.** All four passed. A flight certificate stamps and B4 unlocks.

**Reset.** `R` clears all results and repairs, restoring an untested satellite.

**What it teaches.** Testing is not paperwork. It is deliberately breaking your
own hardware in a building where you can still fix it. The stowed
(`deploy={0}`) configuration also quietly teaches that satellites launch folded.

---

## Animation Timeline

```
0.0s   B0 — crate opens; cradle rolls into the hall
3.0s   B1 — crane move past the four stations, each lighting in turn
7.0s   B2 — question card over a dimmed hall
  ⏸    HOLD — class predicts what could destroy it
       B3 — station selector appears; cradle awaits a choice
  ⏸    HOLD — four tests, learner-paced
       (per test: 1.0 s cradle move, 1.5 s chamber seal,
        6–8 s run with live plots, 1.5 s verdict stamp)
+0.5s  B4 — cradle returns to centre; four green stamps converge
+2.0s  Flight certificate stamps
+4.0s  Transition — hall doors open onto the transporter
```

---

## On-Screen Text

**B1 — station labels**

> **VIBRATION** — can it survive the shaking?
> **THERMAL-VACUUM** — can it survive the cold and the heat?
> **ACOUSTIC** — can it survive the noise?
> **EMI** — do its own systems interfere with each other?

**B2**

> # WHAT COULD DESTROY IT ON THE WAY UP?
> *There are no repairs after launch.*

**B3 — failure toasts**

> Hinge fractured at resonance · Battery over temperature ·
> Reflector deformed · Signal lost in self-noise

**B4**

> **FLIGHT CERTIFICATION GRANTED**
> STELLAR-1 is cleared for launch.

---

## AIRA Dialogue

**B2:** "It has to survive the worst eight minutes of its life before it gets to
do anything at all."

**B3, on the first failure:** "Good. Finding that here cost us three weeks.
Finding it up there would have cost the whole mission."

**B3, thermal:** "Sunlight on one side, empty space on the other. A 270-degree
difference across one machine."

**B4:** "Tested harder than it will ever be used. That's the standard."

---

## Trainer Script

**At B2:** "It's built, it's finished, it works on the bench. Why not just
launch it?"

Let students propose hazards. Most will say "it might break" — push for *how*.

**During B3:** deliberately over-drive one test and let it fail in front of the
class. "That's a good day at work. We just found that on the ground."

---

## HUD

Right edge: four test cards with pass/fail state. Bottom: intensity slider and
Run for the active station. Top-right: schedule bar accumulating repair time.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Tests | 2 (shake, hot/cold) | 3 | all 4 |
| Readouts | qualitative bars | rounded values | exact values + units |
| Failure thresholds | very forgiving | forgiving | realistic |
| Schedule cost | hidden | shown | shown and carried to Slide 13 |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 120 |
| Triangles | ≤ 320 k |
| Foam wedge array | instanced, single draw |
| Motion blur | vibration test only |
| Chambers | only the active chamber's interior is mounted |

The vibration test is the frame-time risk: high-frequency transform updates on
the whole satellite. Drive it on a vertex shader offset rather than per-object
transforms.

---

## Continuity Notes

`deploy={0}` here is important — this is the first time STELLAR-1 is seen
stowed, and it prepares students for Slide 8, where it must fit inside a
fairing. Slide 8 opens with it in exactly this configuration.

Any component the learner broke and repaired here is flagged in mission state.
Slide 10 gives repaired components a slightly earlier degradation curve — a
quiet, unremarked consequence that rewards careful testing.
