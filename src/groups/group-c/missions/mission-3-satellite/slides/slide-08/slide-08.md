# Slide 08 — Launch

**Time:** 5:15–6:00 · **Core idea:** Getting into orbit

---

## Learning Goal

The set-piece of the mission. Everything built and tested now has eight minutes
to survive.

By the end the learner should understand:

- Getting to orbit is about **sideways speed**, not height
- Rockets stage — they throw away mass as they climb
- The fairing protects the satellite through the atmosphere, then leaves
- Deployment is the moment the satellite becomes a satellite
- Timing matters; a wrong burn puts you in the wrong orbit

---

## Simulation Environment

Sriharikota, pre-dawn. The launch vehicle stands floodlit on the pad, venting.
STELLAR-1 is inside the fairing at the top, stowed, in the exact configuration
Slide 7 left it in.

The camera starts at ground level and does not return there. Over the slide it
climbs the entire way to orbit in a continuous ascent, and the sky drains from
orange to black.

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `pad` | auto | 4.0 s | Vehicle on the pad, venting, floodlit, countdown running |
| B1 | `question` | **trainer** | — | "What's the hard part — going up, or going sideways?" |
| B2 | `ignite` | **interaction** | — | Learner runs the launch console: ignition through orbit insertion |
| B3 | `deploy` | auto | 6.0 s | Separation, panel deployment, first sun acquisition |
| B4 | `alive` | auto | 4.0 s | First telemetry; STELLAR-1 is operational |

---

## Camera Sequence

One continuous ascent, no cuts back to Earth's surface after B2 begins.

**B0** — low, close to the pad, looking up the vehicle's length. Floodlights
flare in the lens. Vent gas drifts across frame.

**B2 — ignition** — hold at the pad as the vehicle clears the tower, then track
it upward; the camera falls behind deliberately, so the vehicle shrinks and the
sound (visual shockwave rings) arrives late.

**B2 — ascent** — attach to the vehicle at a trailing three-quarter, watching
the horizon curve and the sky darken. Stage separation is seen from this
position, the spent stage tumbling away below.

**B2 — fairing** — cut inside the fairing for 1.5 s: darkness, STELLAR-1 lit by
a single work light, then the halves split and daylight floods in. This is the
one cut in the sequence and it should land hard.

**B3** — free-flying camera around STELLAR-1 as it separates and deploys, Earth
turning below.

---

## 3D Assets

- **Launch vehicle** — four stages, strap-on boosters, interstage structures,
  fairing halves that separate as real geometry
- **Launch pad** — tower, umbilicals that swing away, flame trench, water
  deluge, floodlight masts
- **STELLAR-1** — `shared/Stellar1.tsx`, `deploy={0}` → `1` at B3,
  `fairing={1}` → `0` during ascent
- **Earth** — `shared/EarthPBR.tsx`; the camera's altitude drives the visible
  curvature, and the NASA texture is what makes the coastline recognisable as
  the vehicle climbs away from Sriharikota
- **Exhaust** — plume shader, altitude-dependent: tight and bright at sea level,
  expanding to a broad translucent bell in vacuum
- **Atmosphere** — sky colour driven by altitude, from pre-dawn orange through
  deep blue to black with a thin bright limb

---

## Materials & Lighting

Lighting changes continuously with altitude — one animated rig, not four setups:

- **0–10 km:** floodlights + pre-dawn sky, warm `#ff9d5c`
- **10–60 km:** sun rises over the limb; hard sunlight, no atmospheric softening
- **60 km+:** vacuum lighting — hard key, black shadows, Earth-blue fill from
  below
- Engine plume is a light source: `#ffb066`, intensity scaling with throttle,
  visibly lighting the vehicle body and the pad structure

Post: Bloom high during ignition (threshold 0.5), settling back after tower
clear. Motion blur through ascent. Lens flare on sunrise-over-limb. Vignette.

---

## Interactive Simulation

**Mechanic — Launch Console.**

The learner flies the ascent through five timed actions. The vehicle flies
itself between them; the learner's job is timing.

| Step | Control | Correct action | If mistimed |
|---|---|---|---|
| 1. **Ignition** | Hold the ignition key 2 s | Hold until the hold-down releases | Early release → abort, reset to pad |
| 2. **Stage 1 sep** | Press at burnout | Within ±1.5 s of propellant depletion | Early → lost velocity. Late → dead mass, short of orbit |
| 3. **Fairing jettison** | Press above 110 km | Above the atmosphere | Early → aerodynamic heating damages the payload. Late → carrying dead mass |
| 4. **Stage 2 sep** | Press at burnout | Within ±1.5 s | As step 2 |
| 5. **Orbit insertion** | Hold the burn to target velocity | Release at the orbit chosen in Slide 3 | Under → elliptical, decays. Over → too high |

**Live gauges throughout:** altitude, velocity, downrange distance, remaining
propellant, g-load, and a **target orbit band** showing the altitude committed
in Slide 3.

**Controls**

| Input | Result |
|---|---|
| Hold ignition key | Engines spool; release too early aborts |
| Press / hold action keys | Executes the current step |
| Nothing | The autopilot takes the step 2 s late — the mission continues, degraded |

**Success state.** All five steps within tolerance → the satellite is inserted
into the orbit chosen in Slide 3, and B3 runs at full quality.

**Failure states are survivable and consequential.** A poor insertion puts
STELLAR-1 in the wrong orbit, and the mission continues with it — Slide 9's
contact windows get shorter, Slide 10's fuel budget gets tighter. A total abort
resets to the pad with no penalty, because aborting is the correct call and
should never feel like losing.

**What it teaches.** Orbit is sideways speed. The velocity gauge climbs far
faster than the altitude gauge, and that asymmetry is the entire lesson —
students expect a rocket to be about going up and watch it spend most of its
energy going sideways.

---

## Animation Timeline

```
0.0s   B0 — pad, floodlit, venting; countdown audio under
4.0s   B1 — question card
  ⏸    HOLD — discussion
       B2 — console appears; T-10 count begins
+0s    Ignition: deluge fires, flame trench floods, hold-downs release
+2s    Tower clear; camera begins to fall behind
+18s   Max-Q; vehicle visibly buffets; sky already deep blue
+35s   Stage 1 separation; spent stage tumbles away below
+52s   Fairing jettison — 1.5 s interior cut, halves split, daylight floods in
+70s   Stage 2 separation
+85s   Orbit insertion burn; velocity gauge climbs to target
  ⏸    (each step waits on the learner)
       B3 — spacecraft separation; slow tumble arrested
+2.0s  deploy 0 → 1: panels unfold in sequence
+4.0s  Sun acquisition; panels rotate to face the sun; power gauge rises
       B4 — first telemetry packet; status board goes green
```

*(Ascent is compressed — 8 real minutes into ~90 seconds. State this to the
class; the compression is a teaching decision, not a mistake.)*

---

## On-Screen Text

**B1**

> # WHAT'S THE HARD PART?
> *Going up — or going sideways?*

**B2 — console prompts**

> HOLD FOR IGNITION · STAGE 1 SEPARATION · FAIRING JETTISON ·
> STAGE 2 SEPARATION · ORBIT INSERTION

**B2 — gauges**

> ALTITUDE km · VELOCITY km/h · DOWNRANGE km · PROPELLANT % · TARGET ORBIT

**B3**

> **SPACECRAFT SEPARATION**
> **SOLAR ARRAY DEPLOYMENT**
> **SUN ACQUISITION**

**B4**

> **STELLAR-1 IS ALIVE.**
> First contact with ground station · {chosen orbit}

---

## AIRA Dialogue

**B1:** "Look at both gauges when we go. One of them is the real story."

**B2, at max-Q:** "Worst of the shaking, right here. This is what the vibration
test was for."

**B2, at fairing jettison:** "It hasn't seen daylight since the clean room."

**B3:** "Folded for launch. Opened for work."

**B4:** "That's a satellite now. Not cargo."

---

## Trainer Script

**At B1:** "The International Space Station is about 400 km up — that's Delhi to
Lucknow. You could drive it. So why is getting there so hard?"

Answer at B2 by pointing at the velocity gauge: "Because you have to be going
28,000 km/h *sideways* when you arrive."

**At fairing jettison:** "That's the satellite we built, on slide four."

---

## HUD

Bottom: launch console with the active step highlighted. Left edge: vertical
altitude tape with the target orbit band marked. Right: velocity, propellant,
g-load. Top: mission elapsed time.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Console steps | 2 (ignite, deploy) | 4 | all 5 |
| Timing tolerance | very wide | wide | realistic ±1.5 s |
| Gauges | altitude + speed as bars | rounded numbers | full telemetry, exact |
| Wrong-orbit consequence | none | mentioned | carried into slides 9–11 |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 120 |
| Triangles | ≤ 350 k |
| Plume | single shader-driven mesh, LOD by altitude |
| Pad | unmounted once above 20 km |
| Spent stages | unmounted 4 s after separation |

Aggressive unmounting is what keeps this slide affordable — nothing below the
vehicle stays resident once it is out of frame.

---

## Continuity Notes

STELLAR-1 enters at `deploy={0}`, exactly as Slide 7 left it. The deployment at
B3 is the **only** time the panels unfold in the whole mission; every later
slide shows `deploy={1}`.

The insertion accuracy achieved here is written to mission state and read by
Slide 9 (contact window length) and Slide 10 (station-keeping fuel budget).
Together with Slide 3's orbit and Slide 5's payload, the learner now owns three
decisions, and slides 9–11 are shaped by all three.
