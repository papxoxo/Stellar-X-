// Spline Scene Registry for Stellar-X Educational Lessons
// Maps lesson/question IDs to Spline scene URLs and interactive object triggers

export interface SplineSceneConfig {
  id: string;
  title: string;
  splineUrl?: string; // Replace with custom Spline asset URLs when published
  interactiveObjects: string[];
}

export const SPLINE_SCENES_REGISTRY: Record<string, SplineSceneConfig> = {
  // Quiz Lessons
  'sunlight-journey': {
    id: 'sunlight-journey',
    title: 'Sunlight Journey Scene',
    splineUrl: undefined, // Spline scene URL ready to attach
    interactiveObjects: ['Sun', 'Earth', 'Photons'],
  },
  'sound-in-space': {
    id: 'sound-in-space',
    title: 'Sound in Vacuum Scene',
    splineUrl: undefined,
    interactiveObjects: ['Astronaut1', 'Astronaut2', 'AirBubble', 'HelmetRadio', 'SpaceStation', 'Earth'],
  },
  'iss-orbit': {
    id: 'iss-orbit',
    title: 'ISS Orbital Mechanics Scene',
    splineUrl: undefined,
    interactiveObjects: ['ISS', 'Earth', 'Sun', 'OrbitTrack'],
  },
  'sun-color-reveal': {
    id: 'sun-color-reveal',
    title: 'Sun True Color Scene',
    splineUrl: undefined,
    interactiveObjects: ['Sun', 'AtmosphereLayer'],
  },
  'chandrayaan-landing': {
    id: 'chandrayaan-landing',
    title: 'Chandrayaan-3 Moon Landing Scene',
    splineUrl: undefined,
    interactiveObjects: ['VikramLander', 'ShivShaktiPoint', 'TirangaPoint', 'MoonSurface'],
  },
  'uranus-tilt': {
    id: 'uranus-tilt',
    title: 'Uranus Axial Tilt Scene',
    splineUrl: undefined,
    interactiveObjects: ['UranusPlanet', 'RingSystem', 'AxialLine'],
  },
  'light-speed': {
    id: 'light-speed',
    title: 'Speed of Light Benchmark Scene',
    splineUrl: undefined,
    interactiveObjects: ['Earth', 'LightPulse'],
  },

  // Truth or Bluff Puzzles
  'asteroid-impact': {
    id: 'asteroid-impact',
    title: 'Chicxulub Asteroid Impact Scene',
    splineUrl: undefined,
    interactiveObjects: ['Asteroid', 'EarthSurface'],
  },
  'mars-canyon': {
    id: 'mars-canyon',
    title: 'Valles Marineris Canyon Scene',
    splineUrl: undefined,
    interactiveObjects: ['MarsTerrain', 'CanyonChasm'],
  },
  'time-dilation': {
    id: 'time-dilation',
    title: 'Einstein Time Dilation Scene',
    splineUrl: undefined,
    interactiveObjects: ['SpaceStationClock', 'EarthClock'],
  },
  'saturn-rings': {
    id: 'saturn-rings',
    title: 'Saturn Ring Particles Scene',
    splineUrl: undefined,
    interactiveObjects: ['SaturnBody', 'RingParticles'],
  },
  'mars-gravity': {
    id: 'mars-gravity',
    title: 'Martian Gravity Simulation Scene',
    splineUrl: undefined,
    interactiveObjects: ['AstronautJumper', 'MarsGround'],
  },
  'red-giant-sun': {
    id: 'red-giant-sun',
    title: 'Red Giant Expansion Scene',
    splineUrl: undefined,
    interactiveObjects: ['ExpandingSun', 'InnerPlanets'],
  },
  'star-temperature': {
    id: 'star-temperature',
    title: 'Star Color Spectra Scene',
    splineUrl: undefined,
    interactiveObjects: ['BlueStar', 'RedStar', 'Spectrometer'],
  },
  'olympus-mons': {
    id: 'olympus-mons',
    title: 'Olympus Mons Volcano Scene',
    splineUrl: undefined,
    interactiveObjects: ['VolcanoPeak', 'MarsAtmosphere'],
  },
};

export const getSplineSceneConfig = (id: string): SplineSceneConfig => {
  return (
    SPLINE_SCENES_REGISTRY[id] || {
      id,
      title: `${id} Scene`,
      splineUrl: undefined,
      interactiveObjects: [],
    }
  );
};
