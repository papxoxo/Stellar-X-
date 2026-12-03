# Slide 01 — Meet STELLAR-1

**Time:** 0:00–0:45 · **Core idea:** What is a satellite?

---

## Learning Goal

This slide does **not** teach the definition of a satellite immediately. Its job
is to introduce the main character of the story: STELLAR-1.

For the next 10 minutes students should feel they are following the journey of
one satellite. The first visual impression must be:

> "This is a machine. It is about to go on a mission."

By the end of this slide the learner should be able to say:

- A satellite is an object that travels around another object in space
- The Moon is a natural satellite; STELLAR-1 is an artificial one
- Satellites are sent to space to do a job — not just to travel

The concept is reached by **discovery**, not by reading a definition slide.

### The key design principle

Don't make Slide 1 look like a presentation slide. Make it look like the opening
shot of a space documentary.

---

## Simulation Environment

A wide cinematic view of Earth from space. Mostly dark space with stars, Earth
rotating slowly in centre frame with a soft atmospheric glow. No UI chrome
during the opening — the HUD fades in only after the identification beat.

Everything stays alive: Earth rotates continuously, stars twinkle subtly, solar
panels catch and lose sunlight as STELLAR-1 moves, highlights travel across the
metallic body. No flashy transitions anywhere in this slide.

The feeling to hit: *we are looking at a real satellite travelling through
space.*

---

## Beat Sequence

| Beat | Name | Advance | Duration | What happens |
|---|---|---|---|---|
| B0 | `earth-wide` | auto | 2.0 s | Earth alone. No text. Stars. Slow rotation. |
| B1 | `satellite-enters` | auto | 4.0 s | STELLAR-1 enters from frame right, camera gently follows |
| B2 | `identify` | auto | 3.5 s | Camera pushes in; ID marker appears; satellite makes one slow rotation |
| B3 | `question` | **trainer** | — | Background darkens, big question appears, class discusses (15–20 s) |
| B4 | `explore` | **interaction** | — | Moon / Earth / STELLAR-1 become clickable; all three must be opened |
| B5 | `reveal` | auto | 4.0 s | Objects converge; concept line; natural vs artificial split |
| B6 | `hook` | auto | 5.0 s | Back to STELLAR-1; Mission Control message; the "wait…" moment |
| B7 | `zoom-out` | **trainer** | — | Camera pulls back, satellite fleet appears, title card, → Slide 2 |

B3 and B4 are the two hold points. Everything else flows.

---

## Camera Sequence

The camera is never static. Even during holds it keeps a slow breathing drift.

**B0 — opening.** Position `[0, 2, 18]`, looking at origin. Very slow dolly
inward to `z = 16` over 2 s. Earth fills the lower two-thirds of frame.

**B1 — satellite enters.** STELLAR-1 enters from the right at `x = +14`,
travelling left along its orbital path. The camera **follows it** with a soft
lag (damped look-at, ~0.4 s behind the target) rather than cutting to it. The
satellite gradually comes closer to camera as it crosses.

**B2 — identification.** Slow push-in to `[2, 1.5, 6]`, framing STELLAR-1 at
three-quarter view with Earth's limb behind it. GSAP `power2.inOut`, 3.5 s.

**B3 — question.** Camera holds; background exposure drops. STELLAR-1 stays
clearly lit and legible. Micro-drift only.

**B4 — exploration.** Pull back to `[0, 3, 20]` so Earth, the Moon and
STELLAR-1 are all in frame simultaneously. This is the only wide framing where
all three objects coexist.

**B5 — reveal.** Slight dolly in as the three objects arrange into the
relationship diagram.

**B6 — hook.** Return to a close orbit around STELLAR-1, `[3, 0.5, 5]`, slow
orbital drift around the satellite while it rotates.

**B7 — final transition.** Long pull back to `[0, 6, 40]`. As distance grows,
additional satellites fade in around Earth at different altitudes.

### Idle behaviour

Whenever a beat is holding for the trainer, the camera continues a ±0.15 unit
sinusoidal drift with a 12 s period. Never completely stationary.

---

## 3D Assets

### Earth — `shared/EarthPBR.tsx`

Real NASA imagery, not procedural noise. (Mission 2 generates continents from
fBm noise, which reads as a marbled ball rather than Earth — the opening 2
seconds of this slide cannot survive that.)

- `public/textures/earth/day.jpg` — Blue Marble albedo, 4096×2048
- `public/textures/earth/night.jpg` — city lights, blended across the terminator
- `public/textures/earth/clouds.jpg` — luminance map on a slightly larger sphere,
  drifting at a different rate from the surface, casting soft shadow
- `public/textures/earth/elevation.jpg` — doubles as ocean/specular mask
  (ocean is exactly 0 in this product) and as the source of a derived normal map
- Atmospheric rim: Rayleigh-ish scatter shader, thicker at the limb, warm on the
  sunlit edge, deep blue on the night side
- Rotation: continuous, 0.02 rad/s

### Moon — `shared/Moon.tsx`

- `public/textures/moon/color.jpg` — LRO colour mosaic
- `public/textures/moon/height.jpg` — LOLA elevation as displacement
- Appears in B4 only, entering along a visible orbital arc
- Scale is deliberately **not** to scale; readability wins over accuracy here,
  and the trainer script says so out loud

### STELLAR-1 — `shared/Stellar1.tsx`

Props for this slide: `deploy={1}`, `explode={0}`, `wear={0}`, `spin={0.08}`.

At B2 it makes one slow full rotation so students see its structure — but **do
not reveal or label components yet.** They must first see it as one complete
machine. Component breakdown is slide 4's job.

### Satellite fleet — B7 only

Dozens of LOD2 instances at varied altitudes and inclinations. Per-instance
variation in dish size, panel count and foil hue so the fleet does not read as
one object stamped repeatedly. Some carry cameras, some large antennas, some
different shapes.

### Starfield

~4000 instanced points, subtle twinkle, parallax-correct against camera motion.

---

## Materials & Lighting

- **Key:** Sun, directional `#fff4e6`, intensity 3.0, from upper right
- **Fill:** Earth albedo bounce from below, `#4a7fd4`, intensity 0.4 — this is
  the cue that sells "in orbit"
- **Rim:** cool backlight `#8fb4ff`, intensity 0.6
- **IBL:** environment map required for the metal to read
- Tone mapping `ACESFilmic`, exposure 1.1
- Post: Bloom (threshold 0.75, intensity 0.5), SSAO, Vignette. DoF **on** during
  B2 and B6 (focus locked to STELLAR-1), **off** elsewhere

Solar panels must visibly catch sunlight as the satellite moves — an anisotropic
sweep across the cell grid, timed to the orbital motion, not a loop.

---

## Interactive Simulation

**Mechanic — Object Identification.**

Three objects sit in frame at B4: the Moon, Earth, and STELLAR-1. Each carries a
subtle pulsing hotspot ring. The trainer (or a student at the board) clicks
them in any order.

**Controls**

| Input | Result |
|---|---|
| Click / tap **Moon** | Moon advances visibly along its orbital path; info bubble appears |
| Click / tap **STELLAR-1** | Satellite highlights with a rim glow; info bubble appears |
| Click / tap **Earth** | Earth pulses; info bubble appears |
| Hover | Hotspot ring brightens, object name appears |

**Info bubbles** (anchored in 3D to each object, not in a screen corner):

> **MOON** — Natural Satellite
> A natural object that travels around a planet.

> **STELLAR-1** — Artificial Satellite
> A machine made by humans and sent into space.

> **EARTH** — Planet
> An object that satellites can orbit around.

**Success state.** All three opened. A soft chime, the three bubbles stay
pinned, and the beat unlocks. The Continue affordance appears only now.

**Failure / reset.** There is no wrong answer and nothing to fail — this is
exploration, not assessment. Clicking an already-opened object simply replays
its motion. `R` resets all three to unopened so a second class can run it.

**What it teaches.** The natural/artificial distinction arrives *visually*,
through comparison of three objects the student chose to inspect, instead of
through a definition slide. The Moon moving along its orbit when clicked is the
whole argument: it goes around something, therefore it is a satellite.

---

## Animation Timeline

```
0.0s   Earth fades up from black, already rotating
0.4s   Starfield fades in behind
2.0s   B1 — STELLAR-1 enters frame right, camera begins to follow
3.5s   First solar-panel sun-glint
6.0s   B2 — camera push-in begins
6.8s   ID marker draws in beside the satellite (line, then text)
7.5s   Satellite begins its slow single rotation
9.5s   B3 — background dims to 35%, question fades up
  ⏸    HOLD — trainer-led discussion, 15–20 s
       B4 — camera pulls back, Moon enters on its arc,
            three hotspots begin pulsing
  ⏸    HOLD — until all three objects opened
+0.5s  B5 — bubbles fade, objects converge into the relationship diagram
+2.0s  Concept line types in
+3.0s  Split into Natural / Artificial columns
+4.0s  B6 — return to STELLAR-1, definition clears
+4.5s  Mission Control message line 1
+6.5s  … 2 s pause …
+7.0s  Mission Control message line 2
  ⏸    B7 — camera pulls back, fleet fades in over 3 s, title card
```

---

## On-Screen Text

Deliberately minimal. Everything else is the trainer's to say.

**Opening (B0–B1)** — nothing on screen.

**Identification (B2)**

> **STELLAR-1**
> Mission Satellite

**Main question (B3)**

> # WHAT IS A SATELLITE?
> *And why do we send them into space?*

**Interactive labels (B4)** — see info bubbles above.

**Concept (B5)**

> **EARTH**
> ↓
> **SATELLITE**
>
> **A satellite is an object that travels around another object in space.**
>
> **Natural Satellite** — Moon  **Artificial Satellite** — Human-made spacecraft

Keep this extremely simple. Do not introduce orbital mechanics; that is slide 3.

**Hook (B6)**

> *"But STELLAR-1 isn't in space just to travel around Earth…"*
>
> *"It has a job to do."*

**Final (B7)**

> # Every Satellite Has a Mission.
> **But what is STELLAR-1's job?**

---

## AIRA Dialogue

AIRA stays quiet through B0–B2. The opening belongs to the visuals. The AIRA avatar (`<AIRAAssistant />`) is positioned at the bottom-right corner across all slides.

**B3:** "Before we answer that — what do *you* think?"

**B4, after the first object is opened:** "Two of these are satellites. One of
them isn't. Keep looking."

**B6:** "Every machine we send up there is sent for a reason."

---

## Trainer Script

The distinction between what the trainer says and what appears on screen
matters. Don't put the trainer's words on the slide.

**At B3, on screen:** *What is a satellite?*

**Trainer says:** "Most of you have probably heard this word many times. But
let's forget everything we know for a moment. Look at these three objects. What
do you think they have in common?"

Give students 15–20 seconds. Expect: Moon, space, GPS, TV, rockets, internet.
**Do not correct them yet.** Then advance to B4 and let students direct which
object to click.

**At B6:** pause after "It has a job to do." Let the question land before
advancing. Students should now want to know: *what job?* That curiosity is what
carries into Slide 2.

---

## HUD

Nothing during B0–B2 — the opening must not look like a slide.

From B3 onward, top-left:

```
STELLAR X · SPACE MISSION 03
```

Top-right: beat pip strip (8 pips, current one elongated).
Bottom-right: Continue affordance — visible only when the current beat allows
advancing. Bottom-left: Previous.

No altitude gauges, no telemetry readouts on this slide. Slide 1 is atmosphere,
not instrumentation.

---

## Group Variants

| | Group A (3–4) | Group B (5–6) | Group C (7–9) |
|---|---|---|---|
| Concept line | "A satellite goes around and around something bigger." | as written above | as written, plus "…held there by gravity" |
| Bubble copy | "The Moon goes around Earth." | as written | adds "≈384,400 km away" |
| `depth.orbitalMath` | off | off | off (still too early — slide 3) |
| Hold lengths | longer | as written | may be shortened by trainer |

Scene, camera, assets and interaction are **identical** across all three.

---

## Performance Budget

| | Target |
|---|---|
| Draw calls | ≤ 70 (≤ 95 during B7 fleet) |
| Triangles | ≤ 180 k (≤ 260 k during B7) |
| Textures | Earth set 3.0 MB + Moon 245 KB, shared |
| DoF | B2 and B6 only |
| Fleet | instanced, LOD2 |

The B7 fleet is the only risk point; it must be a single instanced draw.

---

## Continuity Notes

This slide establishes STELLAR-1's canonical silhouette. **Every later slide
uses this same component instance** — slide 4 explodes it, slide 7 shakes it,
slide 8 folds it into a fairing, slide 10 ages it.

Do not model a separate "hero" satellite here for looks. What ships on slide 1
is what ships on slide 11, wear parameter and all.

The final fleet shot deliberately shows satellites of *other* shapes — that
contrast is what makes STELLAR-1 recognisable as a specific machine rather than
a generic icon.
