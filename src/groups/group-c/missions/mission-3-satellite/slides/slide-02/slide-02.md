# Slide 02 — Why Satellites?

**Time:** 0:45–1:30 · **Core idea:** Why they matter

---

## Learning Goal

Slide 1 ended on a question: *what is STELLAR-1's job?* This slide answers it by
removal rather than by listing. Students discover what satellites do by
switching them off and watching ordinary life break.

By the end the learner should understand:

- Satellites are not exotic — they are inside daily routines
- Different satellites do different jobs
- Losing one class of satellite breaks a specific set of services

---

## Simulation Environment

The camera leaves the empty-space framing of Slide 1 and descends toward a
night-side city on Earth's surface — lit windows, moving traffic, a phone in a
hand, a TV, an ATM, an aircraft on approach, a weather map on a screen.

Above the city, four satellites orbit in a thin band, each with a coloured beam
reaching down to the services it supports. STELLAR-1 is among them, its beam
currently dark — it has no assigned job yet.

The scene reads as *ordinary life, quietly held up by machines nobody looks at.*

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `descend` | auto | 3.5 s | Camera drops from orbit toward the night city |
| B1 | `city-alive` | auto | 3.0 s | City services animate; four beams fade in from above |
| B2 | `question` | **trainer** | — | "What would stop working without them?" — class predicts |
| B3 | `blackout` | **interaction** | — | The switchboard: kill satellites, watch services fail |
| B4 | `restore` | auto | 3.0 s | All satellites restored; city recovers; beams re-link |
| B5 | `assign` | auto | 4.0 s | STELLAR-1's beam lights for the first time — it has a job |

---

## Camera Sequence

**B0** — begins at Slide 1's final wide position `[0, 6, 40]` for continuity,
then a long descending dolly to `[0, 2.5, 9]`, Earth's curve flattening as the
city grows. GSAP `power2.inOut`, 3.5 s.

**B1** — slow lateral truck across the city, revealing the four service clusters
in turn.

**B3** — during the simulation the camera holds a three-quarter view where both
the orbital band and the city are visible simultaneously. When a service fails,
a short 0.6 s push toward that cluster, then back. The push is automatic; the
learner never controls the camera.

**B5** — slow rise back toward the orbital band, ending framed on STELLAR-1.

---

## 3D Assets

- **Earth surface tile** — a night-side city block, not the full globe. Lit
  windows as emissive instanced quads, moving vehicle lights along road splines,
  a river reflecting the skyline
- **Four service clusters**, each a small readable diorama:
  - 📱 **Communication** — phone, video call, mast
  - 🧭 **Navigation** — car with a route line, aircraft on approach
  - 🌦️ **Weather** — forecast screen, cyclone swirl
  - 📺 **Broadcast / Banking** — TV, ATM, card terminal
- **Four satellites** in the orbital band — LOD1, visually distinguished by
  payload (dish-heavy, nav antenna, imaging aperture, broadcast reflector)
- **STELLAR-1** — LOD0, `deploy={1}`, beam dark until B5
- **Service beams** — animated pulse shader, one colour per service, travelling
  packets

---

## Materials & Lighting

Night-side scene: the key light is the city itself.

- City emissive: warm `#ffb35c` windows, cool `#7fb3ff` screens
- Moon fill from upper left, `#aebfd6`, intensity 0.5
- Satellites lit primarily by their own status LEDs and by Earth-shine
- Beam shader: additive, pulse packets travelling downward at 1.4 units/s
- Post: Bloom stronger than Slide 1 (threshold 0.6) — city lights should bloom;
  SSAO; Vignette. No DoF.

When a service fails, its cluster's emissive drops to 8% over 0.4 s and its
beam colour desaturates to grey before going dark.

---

## Interactive Simulation

**Mechanic — Blackout Switchboard.**

A console of four toggles sits along the bottom of the frame, one per satellite.
Flipping a toggle off kills that satellite; the scene shows the consequence in
real time.

**Controls**

| Input | Result |
|---|---|
| Toggle **Communication** off | Video call freezes and drops, phone shows "No Signal", mast beacon dies |
| Toggle **Navigation** off | Car route line vanishes, aircraft approach path goes red and holds |
| Toggle **Weather** off | Forecast screen goes to static, cyclone warning banner clears — the storm is still there, unwarned |
| Toggle **Broadcast/Banking** off | TV to colour bars, ATM shows "Offline", card terminal declines |
| Toggle any back on | Service recovers over 0.8 s, beam re-links |
| **Kill all four** | Full city blackout state, held 2 s, then a summary card |

**Success state.** The learner has switched off at least three of the four and
seen the consequence. Killing all four triggers the summary card and unlocks the
beat immediately.

**Failure / reset.** Nothing can be lost. `R` restores all four. The city always
recovers — the point is dependency, not catastrophe.

**What it teaches.** Utility is felt through absence. Students name satellite
services themselves ("wait, the ATM?") rather than reading a list of
applications, and the four categories set up the satellite types taught in
Slide 3.

---

## Animation Timeline

```
0.0s   B0 — descent from orbit begins
2.0s   City lights resolve out of the surface texture
3.5s   B1 — four beams fade in top-down, staggered 0.3 s apart
5.0s   Service clusters begin their idle loops (traffic, call, forecast)
6.5s   B2 — question card fades up over a darkened lower third
  ⏸    HOLD — class predicts what would stop working
       B3 — switchboard slides up from the bottom edge
  ⏸    HOLD — learner-driven, until 3 of 4 toggled
+0.5s  B4 — all satellites restore, beams re-link in sequence
+3.5s  B5 — camera rises; STELLAR-1's beam ignites for the first time
+5.0s  Transition line
```

---

## On-Screen Text

**B2**

> # WHY DO WE NEED SATELLITES?
> *What would stop working if they were gone?*

**B3 — switchboard labels**

> COMMUNICATION · NAVIGATION · WEATHER · BROADCAST & BANKING

**B3 — failure toasts** (appear beside the affected cluster)

> Signal lost · Position unknown · No forecast · Service offline

**B3 — summary card** (on killing all four)

> **Everything above is held up by machines you never see.**

**B5**

> **STELLAR-1 has been given a job.**

---

## AIRA Dialogue

**B2:** "Take a guess before we try it. What breaks first?"

**B3, on first toggle:** "That's one. Keep going — some of these will surprise
you."

**B3, on the banking toggle:** "Card machines need a timestamp accurate to the
microsecond. That comes from space."

**B5:** "Now — what kind of satellite should STELLAR-1 be?"

---

## Trainer Script

**Before B3:** "I'm going to switch these off one at a time. Before I do — put
your hand up if you think turning off a satellite could stop a card machine
working."

Let students choose which toggle to flip. The banking one is the reveal; save it
for last if the class is engaged.

**After B4:** "Everything you just watched break is somebody's normal Tuesday."

---

## HUD

Top-left mission chip. Top-right beat pips. Bottom-centre: the four-toggle
switchboard during B3 only. A small "services online: 4/4" counter tracks state.

---

## Group Variants

| | Group A | Group B | Group C |
|---|---|---|---|
| Services shown | 3 (phone, TV, weather) | 4 as written | 4 + a fifth: emergency search & rescue |
| Failure detail | icon changes only | short toast text | toast + the technical reason |
| Banking reveal | omitted | included | included, with the timing explanation |

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 110 |
| Triangles | ≤ 240 k |
| City windows | instanced emissive quads, one draw |
| Vehicles | instanced along splines, one draw |

The city is the heaviest scene in the first act. Buildings are low-poly blocks
carrying the detail in emissive texture, not geometry.

---

## Continuity Notes

STELLAR-1 appears in the orbital band from B1, but its beam stays dark until B5.
That dark beam is the visual answer to Slide 1's closing question and the setup
for Slide 3's "what type should it be?"

The four service categories introduced here map directly onto the four satellite
types taught in Slide 3. Keep the colour coding identical between the two
slides.
