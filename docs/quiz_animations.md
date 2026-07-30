# Stellar-X Club
# Quiz Animation Specifications

Version: 1.0

---

## General Rules

Every quiz visualization must follow these standards.

- Scientific accuracy is mandatory.
- Visuals must feel like a Pixar-style educational animation rather than a slideshow.
- All animations must be continuous with smooth transitions.
- No Scene 1 / Scene 2 labels.
- Camera movements should be cinematic.
- Objects should use smooth easing instead of abrupt movement.
- Every important object must be directly clickable.
- Never use floating "+" icons.
- Clicking an object opens a small contextual information popup.
- Information popup must never block important educational visuals.
- AIRA Reflection should dynamically reposition itself into empty screen space.
- Animations should pause while the popup is open and resume after closing.
- Every visualization ends with an educational summary before returning to the quiz.

---
## Rendering Requirements

This animation must be implemented as a real-time Three.js scene using React Three Fiber.

Do not replace any scene with a video or pre-rendered animation.

The scene should remain interactive throughout playback.

Students should be able to:

- Rotate the camera
- Zoom
- Pause
- Resume
- Change simulation speed
- Inspect objects

All planets, spacecraft, lighting, shadows, particles, and orbital mechanics must be rendered in real time using Three.js.

# Question 1

## Topic

Why is the Sun so bright in space?

## Status

Current visualization is approved.

No redesign required.

## Learning Objective

Students should understand the basic concept presented in the existing animation.

## Current Visualization

The current Sun visualization already provides the intended learning experience.

Keep the existing animation.

Maintain:

- Current Sun animation
- Current interactions
- Current camera movement
- Current lighting
- Current educational flow

## Improvements Allowed

Only minor quality improvements are permitted.

- Higher quality Sun texture
- Better glow
- Better bloom
- Improved particles
- Slightly smoother camera movement

Do NOT redesign the animation.

Do NOT change the educational sequence.

Do NOT change interaction flow.

## Clickable Objects

Sun

Displays:

- Surface Temperature
- Size
- Distance from Earth

## AIRA Reflection

Should use Smart Placement.

Never cover the Sun.

Never cover educational visuals.

---

# Question 2

## Topic

Why can't astronauts hear each other directly in space?

## Learning Objective

Students should understand that sound cannot travel through the vacuum of space because there are no particles to carry sound waves.

Students should also understand that astronauts communicate using radio systems instead of sound travelling through air.

---

## Animation Story

The visualization should play as one continuous cinematic experience.

Avoid slideshow-style scene transitions.

### Sequence 1

Show a realistic space station.

Two astronauts are performing a spacewalk.

Earth rotates slowly in the background.

One astronaut notices something important.

They turn and wave at the second astronaut.

They appear to shout.

No sound reaches the second astronaut.

The second astronaut continues working.

Eventually they notice only because they see the hand gestures.

---

### Sequence 2

Time briefly slows.

Highlight the empty vacuum between the astronauts.

Show that there are no air particles.

Visualize attempted sound waves fading away immediately after leaving the astronaut.

Do NOT allow sound to travel across space.

---

### Sequence 3

Transition into an educational comparison.

Create a transparent air bubble.

Inside the bubble:

Animated particles carry sound waves successfully.

Remove the bubble.

Sound immediately disappears.

Demonstrate that sound requires a medium.

---

### Sequence 4

Show radio communication.

Blue communication signals travel between helmets.

Second astronaut receives the transmission.

Both astronauts continue their work.

---

## Camera

Start wide.

Slowly move closer.

Orbit around the astronauts.

Zoom during important explanations.

Avoid abrupt cuts.

---

## Environment

High quality Earth

Space station

Stars

Sunlight

Floating particles

Realistic shadows

---

## Character Animation

Friendly astronauts.

Natural body language.

Realistic floating.

Helmet reflections.

Animated gloves.

Suit tethers.

---

## Clickable Objects

Astronaut

Displays

- Space Suit
- Oxygen
- Radio Communication

Space Station

Displays

- Orbit
- Mission
- Crew

Vacuum

Displays

- No Air
- No Sound Transmission

Radio Signal

Displays

- Communication
- Radio Waves

---

## AIRA Reflection

Use Smart Placement.

Never cover astronauts.

Never cover sound demonstration.

Never cover comparison animation.

---

## Final Summary

AIRA explains:

Sound cannot travel through the vacuum of space because there is no medium to carry sound waves.

Astronauts communicate using radio systems.

---

# Question 3

## Topic

Why do astronauts on the International Space Station (ISS) see about 16 sunrises and sunsets every day?

## Learning Objective

Students should understand:

- The International Space Station (ISS) completes one orbit around Earth approximately every 90 minutes.
- During each orbit, the ISS moves from sunlight into Earth's shadow and back into sunlight.
- Every orbit produces one sunrise and one sunset for astronauts aboard the ISS.
- Over a 24-hour period, astronauts experience approximately 16 sunrises and 16 sunsets.
- Earth rotates beneath the ISS, causing the station to pass over different regions during each orbit.

Students should visually understand that day and night in space are caused by entering and leaving Earth's shadow, not by Earth's daily rotation.

---

## Animation Story

The visualization should clearly demonstrate the relationship between the Sun, Earth, and the ISS using an accurate orbital path.

---

### Sequence 1

A realistic 3D Earth slowly rotates on its axis.

The Sun remains fixed on one side of the scene.

One hemisphere is illuminated.

The opposite hemisphere remains in darkness.

Clouds move naturally.

The atmosphere glows softly.

Stars fill the background.

---

### Sequence 2

The International Space Station (ISS) appears in Low Earth Orbit.

The ISS model should be accurate, with visible solar panels and the station facing along its direction of travel.

A small label appears:

🛰 International Space Station (ISS)

The ISS begins orbiting Earth in an inclined orbit (approximately 51.6° inclination).

The orbit must **not** follow the equator.

A faint glowing orbital path appears.

---

### Sequence 3

The camera follows the ISS as it completes its first orbit.

As the ISS enters Earth's shadow:

The surrounding environment gradually darkens.

Stars become brighter.

A small notification appears:

🌅 Sunset #1

As the ISS exits Earth's shadow:

Sunlight gradually returns.

Another notification appears:

🌄 Sunrise #1

A counter updates:

Orbit: 1

Sunrises: 1

Sunsets: 1

---

### Sequence 4

The animation gradually speeds up.

The ISS continues following the exact same orbital plane.

Meanwhile, Earth continues rotating beneath it.

The continents slowly shift underneath each orbit, demonstrating that Earth's rotation changes the ground track.

The orbit counter increases:

Orbit 2

Orbit 3

Orbit 4

...

Orbit 16

The sunrise and sunset counters update simultaneously.

---

### Sequence 5

The animation slows after completing sixteen orbits.

The final counter displays:

16 Orbits

16 Sunrises

16 Sunsets

Earth has completed approximately one full rotation.

The ISS remains in orbit.

---

### Sequence 6

The camera smoothly zooms outward.

The complete system is visible:

☀️ Sun

🌍 Earth

🛰 ISS

Simple animated arrows appear:

Earth → Rotates on its axis

ISS → Orbits Earth every 90 minutes

Sun → Fixed light source

The visualization pauses to reinforce the relationship between all three.

---

## Camera

Wide cinematic opening.

Smooth fly-in toward Earth.

Follow the ISS during the first orbit.

Gradually zoom outward during time acceleration.

Final wide view showing the Sun, Earth, and ISS together.

---

## Environment

Deep space

Stars

Soft atmospheric glow

Earth cloud layer

City lights on the night side

Aurora near the poles

Earth's shadow clearly visible

Subtle orbital motion trail

---

## Clickable Objects

Earth

Displays

• Rotates once every 24 hours
• Day and Night
• Earth's Shadow

International Space Station (ISS)

Displays

• Low Earth Orbit
• Altitude (~400 km)
• Orbital Period (~90 minutes)
• Speed (~28,000 km/h)
• Inclination (51.6°)

Sun

Displays

• Source of Sunlight
• Illuminates Earth

Orbit Counter

Displays

• Total Orbits
• Sunrises
• Sunsets

Earth's Shadow

Displays

• Umbra
• Causes orbital sunrise and sunset

---

## AIRA Reflection

Smart Placement enabled.

Never cover:

Earth

ISS

Sun

Orbit Counter

Sunrise/Sunset Counter

Earth's Shadow

---
## Technical Notes

- Use a realistic NASA-style ISS model with correctly proportioned solar arrays and main modules.
- Keep the ISS in Low Earth Orbit at approximately 400 km above Earth's surface.
- The orbital path must be inclined (~51.6°) and should never appear to orbit directly above the equator.
- The ISS should maintain a consistent orientation while travelling along its orbit.
- Earth's shadow should appear as a smooth shadow cone extending away from the Sun, allowing the ISS to transition naturally between daylight and darkness.
- Earth's rotation should remain noticeably slower than the ISS orbital motion throughout the animation.

## Final Summary

AIRA explains:

"The International Space Station completes one orbit around Earth approximately every 90 minutes. During each orbit, it enters Earth's shadow and then returns to sunlight, creating one sunset and one sunrise. Because the ISS completes about 16 orbits every day, astronauts experience approximately 16 sunrises and 16 sunsets in a 24-hour period."

# Question 4

## Topic

Why does the Sun appear white in space but yellow or orange from Earth?

## Learning Objective

Students should understand that:

- The Sun naturally emits white light.
- Earth's atmosphere scatters shorter wavelengths of light.
- Because of atmospheric scattering, the Sun appears yellowish or orange when viewed from Earth.
- Outside Earth's atmosphere, astronauts observe the Sun as white.

---

## Animation Story

The visualization should feel like an interactive science experiment instead of a static explanation.

---

### Sequence 1

Begin in deep space.

A realistic white Sun appears against a black star-filled background.

The Sun should emit soft white light with realistic glow, solar flares and subtle particle effects.

Display a small label:

☀ Sun (Observed from Space)

No atmosphere is visible.

Students immediately see the Sun as pure white.

---

### Sequence 2

A semi-transparent atmospheric layer appears beside the Sun.

The atmosphere looks like a glowing blue curved sheet with moving particles.

AIRA says:

"Let's see what happens when sunlight passes through Earth's atmosphere."

Students can drag this atmosphere layer across the Sun.

---

### Sequence 3

As the atmosphere passes across the Sun:

The covered portion gradually changes from

Pure White

↓

Soft Yellow

↓

Golden Orange

The uncovered portion remains bright white.

Students instantly compare both versions side-by-side.

The transition should be smooth and visually satisfying.

---

### Sequence 4

Small animated light rays begin travelling from the Sun.

As they pass through the atmosphere:

Blue light particles scatter outward.

Yellow and orange light continue toward Earth.

Use beautiful glowing particle animations instead of text-heavy explanations.

The atmosphere should feel alive.

---

### Sequence 5

Students can freely drag the atmosphere back and forth.

Every movement instantly updates the Sun's colour.

This makes the visualization interactive rather than passive.

---

### Sequence 6

The atmosphere disappears.

The Sun instantly returns to bright white.

Split-screen comparison appears.

LEFT

🚀 Viewed from Space

White Sun

RIGHT

🌍 Viewed from Earth

Yellow / Orange Sun

---

## Camera

Slow cinematic zoom.

Soft orbit around the Sun.

Close-up while dragging atmosphere.

Smooth transitions.

No scene cuts.

---

## Environment

Deep space

Stars

Solar glow

Particle effects

Atmospheric scattering

Beautiful lighting

---

## Interactions

Students can click:

Sun

Shows

• Surface Temperature
• White Light
• Nuclear Fusion

Atmosphere

Shows

• Atmospheric Scattering
• Blue Light
• Earth's Air

Light Rays

Shows

• White Light
• Visible Spectrum

Blue Particles

Shows

• Short Wavelength
• Scattering

---

## AIRA Reflection

Smart Placement enabled.

Never block:

Sun

Atmosphere

Drag interaction

Comparison screen

---

## Final Summary

AIRA explains:

"The Sun is naturally white.

Earth's atmosphere scatters shorter blue wavelengths, making the remaining light appear warmer to our eyes.

That's why astronauts see a white Sun while we often see it as yellow or orange."

# Question 5

## Topic

How did Chandrayaan-3 achieve its historic Moon landing?

## Learning Objective

Students should understand:

- Chandrayaan-3 successfully landed near the Moon's south pole.
- The landing site is Shiv Shakti Point.
- Tiranga Point represents the Chandrayaan-2 mission location.
- Scientific progress comes from continuous learning and improvement.

---

## Animation Story

The animation should feel like a Pixar-quality cinematic mission rather than a slideshow.

It should celebrate perseverance instead of highlighting failure.

---

### Sequence 1

A realistic Moon rotates slowly.

The south polar region glows softly.

Mission timeline appears.

2019

↓

Chandrayaan-2

↓

2023

↓

Chandrayaan-3

Timeline smoothly fades away.

---

### Sequence 2

The Chandrayaan-3 spacecraft approaches.

Solar panels rotate.

Spacecraft gently adjusts orientation.

The propulsion module separates.

The Vikram Lander begins descent.

---

### Sequence 3

Students watch the landing from multiple cinematic camera angles.

Rear Camera

Side Camera

Cockpit Camera

Wide Moon Camera

Altitude decreases.

Velocity decreases.

Small telemetry indicators update live.

Altitude

Velocity

Descent Speed

Thruster Status

---

### Sequence 4

Thrusters fire continuously.

Dust begins lifting.

The lander slowly touches down.

Dust settles.

Mission Control confirms:

Successful Soft Landing

Fireworks or celebrations should NOT appear.

Keep it emotional but realistic.

---

### Sequence 5

A glowing marker appears.

📍 Shiv Shakti Point

Camera zooms outward.

A second marker fades in.

📍 Tiranga Point

A glowing connection line appears.

Message fades in:

"Every success is built on lessons learned from previous missions."

---

### Sequence 6

The camera slowly circles the Moon.

Both landmarks remain visible.

A communication beam travels from the Moon back toward Earth.

Mission Confirmed.

---

## Camera

Smooth cinematic movement.

Moon orbit shots.

Close-up during landing.

Wide reveal.

Final cinematic zoom out.

---

## Environment

High quality Moon

Accurate craters

Landing dust

Realistic lighting

Space background

---

## Clickable Objects

Moon

Displays

• South Pole
• Lunar Terrain

Vikram Lander

Displays

• Landing Legs
• Thrusters
• Instruments

Shiv Shakti Point

Displays

• Chandrayaan-3 Landing Site

Tiranga Point

Displays

• Chandrayaan-2 Mission Location

Communication Beam

Displays

• Earth Communication

---

## AIRA Reflection

Smart Placement enabled.

Never cover:

Moon

Landing

Telemetry

Mission labels

---

## Final Summary

AIRA explains:

"Every mission teaches scientists something valuable.

Chandrayaan-2 provided knowledge that helped Chandrayaan-3 successfully land near the Moon's south pole.

Scientific exploration grows through persistence."

# Question 6

## Topic

Existing Animation

## Status

Approved.

No redesign required.

Keep the current animation exactly as it is.

Only allow:

- Better lighting
- Higher quality assets
- Smoother animations
- Better camera movement

No educational changes.

No interaction changes.

No redesign.

# Question 7

## Topic

How fast does light travel around Earth?

## Learning Objective

Students should understand:

- Light travels approximately 300,000 km/s.
- Earth's circumference is approximately 40,075 km.
- Light can travel around Earth roughly 7.5 times in one second.

Students should visually experience this enormous speed difference.

---

## Animation Story

The visualization should emphasize speed through motion rather than text.

---

### Sequence 1

A beautiful 3D Earth slowly rotates.

Clouds move naturally.

Atmosphere glows softly.

Stars twinkle.

---

### Sequence 2

A glowing photon appears.

Small label:

💡 Photon (Light Particle)

The photon begins moving around Earth's equator.

Leave behind a bright glowing trail.

---

### Sequence 3

Each completed revolution increases a counter.

Lap 1

Lap 2

Lap 3

...

Lap 7

Earth continues rotating very slowly.

Students clearly notice the enormous speed difference.

---

### Sequence 4

As the photon approaches its eighth lap:

The animation slows dramatically.

A timer reaches:

1.0 second

The photon stops at approximately:

7.5 revolutions

A glowing comparison panel appears.

🌍 Earth Rotation

24 Hours

↓

💡 Light Speed

7.5 Earth Laps

1 Second

---

### Sequence 5

For several seconds:

Earth continues rotating slowly.

Photon loops rapidly.

Students visually compare both movements side by side.

---

### Sequence 6

Everything zooms outward.

Earth.

Photon Trail.

Comparison Panel.

Fade into explanation.

---

## Camera

Wide opening.

Follow photon.

Orbit Earth.

Slow-motion finish.

Final zoom out.

---

## Environment

Deep space

Stars

Aurora glow

Atmospheric glow

Photon particles

Motion trails

---

## Clickable Objects

Earth

Displays

• Circumference
• Rotation

Photon

Displays

• Speed of Light
• Electromagnetic Wave

Photon Trail

Displays

• Distance Travelled

Timer

Displays

• One Second

---

## AIRA Reflection

Smart Placement enabled.

Never cover:

Earth

Photon

Lap Counter

Comparison Panel

---

## Final Summary

AIRA explains:

"Light travels so quickly that it could circle Earth's circumference about 7.5 times in just one second.

Compared to light, Earth's rotation is incredibly slow."
