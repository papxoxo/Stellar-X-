# Slide 01 — Mission Briefing

---

## Learning Goal

The learner should immediately relate to a real-world internet problem and begin questioning why internet connections fail.

By the end of this slide, the learner should understand:

- Internet can become slow for multiple reasons.
- Communication is possible even in places without mobile towers.
- Satellite communication enables global connectivity.
- Starlink solves problems differently from traditional internet infrastructure.

This slide is designed to create curiosity rather than explain the full concept.

---

## Simulation Environment

Render this slide as a **real-time interactive Mission Control simulation**, not as a presentation or slideshow.

The learner enters a futuristic Stellar-X Mission Control room.

A large holographic Earth dominates the centre of the environment while multiple communication systems operate around it.

Everything in the scene should remain alive through continuous animation.

The simulation must immediately communicate:

> "How does internet reach everywhere?"

This environment should feel comparable to a NASA mission control centre combined with futuristic holographic technology.

---

## Camera Sequence

The camera should never remain static.

### Opening (0–3 seconds)

- Camera begins slightly above Earth.
- Slowly dolly inward.
- Earth rotates beneath the camera.

### Exploration (3–8 seconds)

- Camera performs a slow orbital movement.
- Research ship enters view.
- Aircraft becomes visible.
- Satellite constellation begins surrounding Earth.

### Idle Loop

Once complete:

- Very slow orbital camera drift.
- Tiny breathing movement.
- Smooth cinematic GSAP easing.
- Never completely stationary.

---

## 3D Assets

### Earth

- Photorealistic PBR Earth
- Day & Night textures
- Atmosphere
- Cloud layer
- Ocean reflections
- Rim lighting
- HDR environment lighting

---

### Low Earth Orbit Satellites

Multiple realistic Starlink satellites.

Each satellite includes:

- Solar panels
- Antenna
- Satellite body
- Blue emissive status lights

Satellites continuously orbit Earth.

---

### Geostationary Satellite

One traditional GEO satellite positioned much farther away.

Large.

Static.

Gold solar arrays.

Used later for comparison.

---

### Research Ship

Large research vessel floating in the Pacific Ocean.

Includes:

- Starlink terminal
- Navigation lights
- Ocean bobbing animation

---

### Commercial Aircraft

Aircraft flying above Earth.

Animated flight path.

Blinking navigation lights.

---

### Mission Control

Large holographic environment including:

- Floating HUD projections
- Holographic control panels
- Blue volumetric lighting
- Glass reflections
- Interactive console elements

---

## Lighting

Lighting should feel cinematic.

Use:

- HDR Environment
- Directional Sun Light
- Hemisphere Light
- Ambient Blue Fill
- Bloom
- Atmospheric Glow
- Volumetric Light Scattering

Avoid flat lighting.

Avoid overly bright white lights.

---

## Materials

All major assets should use physically based rendering.

Earth:

- MeshPhysicalMaterial
- Roughness Map
- Normal Map
- Specular Map
- Cloud Layer
- Atmosphere Shader

Satellites:

- Metallic materials
- Emissive LEDs
- Reflective solar panels

Mission Control:

- Frosted glass
- Metallic panels
- Cyan holographic shaders

Communication Beams:

- Additive shader material
- Animated glow
- Particle pulses

---

## Animation Timeline

Scene begins immediately.

Earth rotates continuously.

Cloud layer rotates independently.

Satellites orbit continuously.

Communication beams pulse continuously.

Mission Control holograms softly animate.

Background particles drift slowly.

Aircraft flies.

Research ship gently moves with waves.

Nothing should ever appear frozen.

---

## Interactions

Everything below is clickable.

### Earth

Displays:

- Radius
- Population
- Connected Regions
- Global Coverage

---

### Research Ship

Displays:

- Location
- Active Starlink Terminal
- Ping
- Download Speed

---

### Aircraft

Displays:

- Altitude
- Satellite Internet Status
- Current Connectivity

---

### LEO Satellite

Displays:

- Orbit Height
- Active Laser Links
- Connected Satellites

---

### Diagnostics Button

When clicked:

Run a complete communication simulation.

Animate:

Ship

↓

Satellite

↓

Satellite Mesh

↓

Ground Station

Blue photon packets should visibly travel through every communication path.

---

## AIRA Dialogue

**AIRA**

> Cadet...

> Every great engineer begins by asking one simple question...

> Why does the internet suddenly become slow?

> Imagine joining an online class and suddenly your video freezes.

> Now imagine being in the middle of the Pacific Ocean and still watching videos without interruption.

> How is that possible?

> Today we'll discover how satellite internet works and why Starlink changed global communication forever.

---

## HUD

Preserve the existing Stellar-X interface.

Keep:

- Navigation
- Progress indicator
- Mission title
- Key Outcomes panel
- AIRA companion
- Typography
- Glassmorphism
- Bottom dialogue layout

Do **not** redesign the UI.

Only replace the simulation.

---

## Performance Requirements

Target:

- Stable 60 FPS
- No flickering
- No placeholder objects
- No empty canvas
- No static backgrounds
- Smooth GSAP camera
- Smooth particle systems
- Real-time animation
- Fully interactive scene

Simulation should remain responsive while all animations run simultaneously.

---

## Technical Notes

Framework:

- React 18
- TypeScript

Rendering:

- Three.js
- React Three Fiber

Helpers:

- @react-three/drei

Post Processing:

- @react-three/postprocessing
- Bloom
- Vignette

Animation:

- GSAP
- useFrame()

Materials:

- MeshPhysicalMaterial
- Custom Atmosphere Shader
- Fresnel Rim Shader
- Additive Communication Beam Shader

Architecture:

- All Slide 01 components must remain inside `slides/slide-01/`.
- Do not modify mission logic.
- Do not modify save/resume/review flow.
- Do not modify fonts or AIRA architecture.
- Do not reuse Stellar Voyage's existing Earth scene.
- This slide should function as a completely self-contained production-quality 3D simulation.