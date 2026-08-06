import * as THREE from 'three';

export type SpaceEnvironmentType =
  | 'SUNLIGHT_JOURNEY'
  | 'SOUND_IN_SPACE'
  | 'ISS_ORBIT'
  | 'SUN_COLOR_REVEAL'
  | 'CHANDRAYAAN_LANDING'
  | 'URANUS_TILT'
  | 'LIGHT_SPEED'
  | 'ASTEROID_IMPACT'
  | 'MARS_CANYON'
  | 'TIME_DILATION'
  | 'SATURN_RINGS'
  | 'MARS_GRAVITY'
  | 'RED_GIANT_SUN'
  | 'MARS_RADIATION'
  | 'STAR_TEMPERATURE'
  | 'OLYMPUS_MONS'
  | 'DEEP_SPACE';

export type CameraStyle =
  | 'SLOW_ORBITAL_SWEEP'
  | 'CLOSE_INSPECTION'
  | 'FOLLOW_OBJECT'
  | 'WIDE_ESTABLISHING'
  | 'GRAVITATIONAL_LENSING_FLYBY';

export interface SemanticSceneBlueprint {
  id: string;
  topicName: string;
  environmentType: SpaceEnvironmentType;
  primarySubject: string;
  supportingBodies: string[];
  lighting: {
    sunColor: string;
    sunIntensity: number;
    sunPosition: THREE.Vector3;
    ambientColor: string;
    ambientIntensity: number;
    shadowConeEnabled: boolean;
  };
  cameraConfig: {
    style: CameraStyle;
    initialPos: THREE.Vector3;
    targetPos: THREE.Vector3;
    fov: number;
  };
  proceduralEffects: {
    dustDensity: number;
    starCount: number;
    auroraIntensity: number;
    solarFlareActivity: number;
    nebulaGlowColor: string;
    cloudMotionSpeed: number;
    atmosphericShimmer: boolean;
  };
  smartPlacementHUD: {
    preferredPosition: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  };
}

export interface QuestionInputMetadata {
  id: string | number;
  title: string;
  topic?: string;
  question?: string;
  statement?: string;
  learningObjective?: string;
  keywords?: string[];
  visualization?: string;
}

export class AISceneDirector {
  private static instance: AISceneDirector;

  public static getInstance(): AISceneDirector {
    if (!AISceneDirector.instance) {
      AISceneDirector.instance = new AISceneDirector();
    }
    return AISceneDirector.instance;
  }

  /**
   * Analyzes input question metadata and generates a scientifically accurate 3D scene blueprint
   */
  public generateBlueprint(input: QuestionInputMetadata): SemanticSceneBlueprint {
    const textToAnalyze = `${input.title || ''} ${input.topic || ''} ${input.question || ''} ${input.statement || ''} ${input.visualization || ''} ${(input.keywords || []).join(' ')}`.toLowerCase();

    // 1. Precise 16-Question Domain Classifier
    let envType: SpaceEnvironmentType = 'DEEP_SPACE';

    if (textToAnalyze.includes('sunlight') || textToAnalyze.includes('reach earth') || textToAnalyze.includes('8 minutes')) {
      envType = 'SUNLIGHT_JOURNEY';
    } else if (textToAnalyze.includes('sound') || textToAnalyze.includes('hear someone') || textToAnalyze.includes('vacuum')) {
      envType = 'SOUND_IN_SPACE';
    } else if (textToAnalyze.includes('sunrises') || textToAnalyze.includes('iss astronauts see') || textToAnalyze.includes('16 sunrises')) {
      envType = 'ISS_ORBIT';
    } else if (textToAnalyze.includes('color is the sun') || textToAnalyze.includes('color of the sun') || textToAnalyze.includes('outside earth')) {
      envType = 'SUN_COLOR_REVEAL';
    } else if (textToAnalyze.includes('chandrayaan') || textToAnalyze.includes('south pole') || textToAnalyze.includes('india') || textToAnalyze.includes('landed near')) {
      envType = 'CHANDRAYAAN_LANDING';
    } else if (textToAnalyze.includes('spins on its side') || textToAnalyze.includes('uranus') || textToAnalyze.includes('98°')) {
      envType = 'URANUS_TILT';
    } else if (textToAnalyze.includes('speed of light') || textToAnalyze.includes('circle the entire earth') || textToAnalyze.includes('7.5 times')) {
      envType = 'LIGHT_SPEED';
    } else if (textToAnalyze.includes('dinosaur') || textToAnalyze.includes('extinction') || textToAnalyze.includes('chicxulub') || textToAnalyze.includes('asteroid caused')) {
      envType = 'ASTEROID_IMPACT';
    } else if (textToAnalyze.includes('valles marineris') || textToAnalyze.includes('longest canyon') || textToAnalyze.includes('mars canyons')) {
      envType = 'MARS_CANYON';
    } else if (textToAnalyze.includes('time passes faster') || textToAnalyze.includes('time dilation') || textToAnalyze.includes('age faster')) {
      envType = 'TIME_DILATION';
    } else if (textToAnalyze.includes('saturn') || textToAnalyze.includes('saturn\'s rings') || textToAnalyze.includes('water ice')) {
      envType = 'SATURN_RINGS';
    } else if (textToAnalyze.includes('weigh the same') || textToAnalyze.includes('mars gravity') || textToAnalyze.includes('38%')) {
      envType = 'MARS_GRAVITY';
    } else if (textToAnalyze.includes('red giant') || textToAnalyze.includes('sun will eventually') || textToAnalyze.includes('runs out of fuel')) {
      envType = 'RED_GIANT_SUN';
    } else if (textToAnalyze.includes('radiation') || textToAnalyze.includes('magnetic field') || textToAnalyze.includes('harmful radiation')) {
      envType = 'MARS_RADIATION';
    } else if (textToAnalyze.includes('hottest stars') || textToAnalyze.includes('blue in color') || textToAnalyze.includes('star temperature')) {
      envType = 'STAR_TEMPERATURE';
    } else if (textToAnalyze.includes('olympus mons') || textToAnalyze.includes('tallest volcano') || textToAnalyze.includes('everest')) {
      envType = 'OLYMPUS_MONS';
    }

    // 2. Scientifically & Visually Tailored Pixar-Quality 3D Blueprints
    switch (envType) {
      case 'SUNLIGHT_JOURNEY':
        return {
          id: String(input.id),
          topicName: input.topic || '☀️ Sun & Light Journey',
          environmentType: 'SUNLIGHT_JOURNEY',
          primarySubject: 'SUNLIGHT_JOURNEY',
          supportingBodies: ['Sun', 'Earth', 'PhotonBeam', 'SpaceDust'],
          lighting: {
            sunColor: '#fffde4',
            sunIntensity: 5.0,
            sunPosition: new THREE.Vector3(-25, 0, 0),
            ambientColor: '#1c0a00',
            ambientIntensity: 0.45,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'WIDE_ESTABLISHING',
            initialPos: new THREE.Vector3(0, 8, 32),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 48,
          },
          proceduralEffects: {
            dustDensity: 0.6,
            starCount: 4000,
            auroraIntensity: 0.0,
            solarFlareActivity: 1.0,
            nebulaGlowColor: '#ea580c',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'SOUND_IN_SPACE':
        return {
          id: String(input.id),
          topicName: input.topic || '⚡ Physics in Space Vacuum',
          environmentType: 'SOUND_IN_SPACE',
          primarySubject: 'SOUND_IN_SPACE',
          supportingBodies: ['Astronaut1', 'Astronaut2', 'ISS', 'Earth', 'MutedSoundIndicator'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 3.5,
            sunPosition: new THREE.Vector3(30, 15, 20),
            ambientColor: '#0a1026',
            ambientIntensity: 0.4,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(-2, 4, 18),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 44,
          },
          proceduralEffects: {
            dustDensity: 0.4,
            starCount: 3500,
            auroraIntensity: 0.5,
            solarFlareActivity: 0.2,
            nebulaGlowColor: '#3b82f6',
            cloudMotionSpeed: 0.0004,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'ISS_ORBIT':
        return {
          id: String(input.id),
          topicName: input.topic || '🛰️ ISS Orbit & 16 Sunrises',
          environmentType: 'ISS_ORBIT',
          primarySubject: 'ISS_ORBIT',
          supportingBodies: ['ISS', 'Earth', 'Sun', 'TerminatorLine', 'OrbitRing'],
          lighting: {
            sunColor: '#ffea00',
            sunIntensity: 4.0,
            sunPosition: new THREE.Vector3(40, 5, 20),
            ambientColor: '#0c1427',
            ambientIntensity: 0.35,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 12, 28),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 46,
          },
          proceduralEffects: {
            dustDensity: 0.3,
            starCount: 4000,
            auroraIntensity: 0.8,
            solarFlareActivity: 0.3,
            nebulaGlowColor: '#0284c7',
            cloudMotionSpeed: 0.0006,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'SUN_COLOR_REVEAL':
        return {
          id: String(input.id),
          topicName: input.topic || '🌌 True Color of the Sun',
          environmentType: 'SUN_COLOR_REVEAL',
          primarySubject: 'SUN_COLOR_REVEAL',
          supportingBodies: ['WhiteSunCore', 'WhiteCorona', 'SolarFlares', 'DistantEarth'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 5.5,
            sunPosition: new THREE.Vector3(0, 0, 0),
            ambientColor: '#1e1b4b',
            ambientIntensity: 0.5,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 2, 18),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.5,
            starCount: 4500,
            auroraIntensity: 0.0,
            solarFlareActivity: 1.0,
            nebulaGlowColor: '#818cf8',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'CHANDRAYAAN_LANDING':
        return {
          id: String(input.id),
          topicName: input.topic || '🌙 Chandrayaan-3 South Pole Landing',
          environmentType: 'CHANDRAYAAN_LANDING',
          primarySubject: 'CHANDRAYAAN_LANDING',
          supportingBodies: ['MoonSouthPole', 'ChandrayaanLander', 'IndianFlag', 'EarthBackground'],
          lighting: {
            sunColor: '#e2e8f0',
            sunIntensity: 2.6,
            sunPosition: new THREE.Vector3(30, 20, 25),
            ambientColor: '#0f172a',
            ambientIntensity: 0.4,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 6, 20),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 42,
          },
          proceduralEffects: {
            dustDensity: 0.3,
            starCount: 4500,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#38bdf8',
            cloudMotionSpeed: 0.0002,
            atmosphericShimmer: false,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'URANUS_TILT':
        return {
          id: String(input.id),
          topicName: input.topic || '🪐 Uranus 98° Horizontal Tilt',
          environmentType: 'URANUS_TILT',
          primarySubject: 'URANUS_TILT',
          supportingBodies: ['Uranus', 'IceRings', 'TiltIndicator', 'Stars'],
          lighting: {
            sunColor: '#e0f2fe',
            sunIntensity: 2.8,
            sunPosition: new THREE.Vector3(45, 10, 20),
            ambientColor: '#041020',
            ambientIntensity: 0.45,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 5, 22),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 44,
          },
          proceduralEffects: {
            dustDensity: 0.4,
            starCount: 4000,
            auroraIntensity: 0.2,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#06b6d4',
            cloudMotionSpeed: 0.0002,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'LIGHT_SPEED':
        return {
          id: String(input.id),
          topicName: input.topic || '🌠 Speed of Light 7.5x Earth Orbit',
          environmentType: 'LIGHT_SPEED',
          primarySubject: 'LIGHT_SPEED',
          supportingBodies: ['Sun', 'Earth', 'RapidPhotonTrail', 'SolarSystem'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 4.5,
            sunPosition: new THREE.Vector3(-30, 10, 0),
            ambientColor: '#0f172a',
            ambientIntensity: 0.35,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'WIDE_ESTABLISHING',
            initialPos: new THREE.Vector3(0, 16, 32),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 50,
          },
          proceduralEffects: {
            dustDensity: 0.6,
            starCount: 5000,
            auroraIntensity: 0.4,
            solarFlareActivity: 0.5,
            nebulaGlowColor: '#818cf8',
            cloudMotionSpeed: 0.0008,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'ASTEROID_IMPACT':
        return {
          id: String(input.id),
          topicName: input.topic || '☄️ Chicxulub Asteroid Impact',
          environmentType: 'ASTEROID_IMPACT',
          primarySubject: 'ASTEROID_IMPACT',
          supportingBodies: ['AncientEarth', 'GiantAsteroid', 'AtmosphericGlow', 'SpaceDust'],
          lighting: {
            sunColor: '#fef08a',
            sunIntensity: 3.5,
            sunPosition: new THREE.Vector3(40, 15, 20),
            ambientColor: '#1c1917',
            ambientIntensity: 0.4,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 8, 24),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 46,
          },
          proceduralEffects: {
            dustDensity: 0.8,
            starCount: 3000,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.2,
            nebulaGlowColor: '#f59e0b',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'MARS_CANYON':
        return {
          id: String(input.id),
          topicName: input.topic || '🔴 Valles Marineris Canyon System',
          environmentType: 'MARS_CANYON',
          primarySubject: 'MARS_CANYON',
          supportingBodies: ['Mars', 'VallesMarineris', 'DustStorm', 'Phobos'],
          lighting: {
            sunColor: '#ffedd5',
            sunIntensity: 3.0,
            sunPosition: new THREE.Vector3(45, 12, 25),
            ambientColor: '#2a0c04',
            ambientIntensity: 0.5,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 6, 20),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 42,
          },
          proceduralEffects: {
            dustDensity: 0.9,
            starCount: 2500,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#ea580c',
            cloudMotionSpeed: 0.0002,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'TIME_DILATION':
        return {
          id: String(input.id),
          topicName: input.topic || '⏳ Einstein Time Dilation & Relativity',
          environmentType: 'TIME_DILATION',
          primarySubject: 'TIME_DILATION',
          supportingBodies: ['Earth', 'ISS', 'EarthClockHologram', 'ISSClockHologram'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 3.5,
            sunPosition: new THREE.Vector3(30, 15, 20),
            ambientColor: '#090d16',
            ambientIntensity: 0.35,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 10, 26),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.4,
            starCount: 4000,
            auroraIntensity: 0.5,
            solarFlareActivity: 0.2,
            nebulaGlowColor: '#6366f1',
            cloudMotionSpeed: 0.0004,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'SATURN_RINGS':
        return {
          id: String(input.id),
          topicName: input.topic || '🪐 Saturn\'s Water Ice Ring System',
          environmentType: 'SATURN_RINGS',
          primarySubject: 'SATURN_RINGS',
          supportingBodies: ['Saturn', 'WaterIceRings', 'IcyParticles', 'Titan'],
          lighting: {
            sunColor: '#fef3c7',
            sunIntensity: 3.2,
            sunPosition: new THREE.Vector3(50, 15, 30),
            ambientColor: '#1e1406',
            ambientIntensity: 0.45,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 8, 25),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 44,
          },
          proceduralEffects: {
            dustDensity: 0.5,
            starCount: 3500,
            auroraIntensity: 0.2,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#d97706',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'MARS_GRAVITY':
        return {
          id: String(input.id),
          topicName: input.topic || '👨‍🚀 Mars 38% Gravity Jump',
          environmentType: 'MARS_GRAVITY',
          primarySubject: 'MARS_GRAVITY',
          supportingBodies: ['MarsSurface', 'JumpingAstronaut', 'FloatingDebris'],
          lighting: {
            sunColor: '#ffedd5',
            sunIntensity: 3.0,
            sunPosition: new THREE.Vector3(40, 10, 20),
            ambientColor: '#2a0c04',
            ambientIntensity: 0.5,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 5, 18),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 42,
          },
          proceduralEffects: {
            dustDensity: 0.7,
            starCount: 2500,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#c25535',
            cloudMotionSpeed: 0.0002,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'RED_GIANT_SUN':
        return {
          id: String(input.id),
          topicName: input.topic || '☀️ Sun Red Giant Transformation',
          environmentType: 'RED_GIANT_SUN',
          primarySubject: 'RED_GIANT_SUN',
          supportingBodies: ['ExpandingRedGiant', 'SolarPlasma', 'EngulfedOrbits'],
          lighting: {
            sunColor: '#ef4444',
            sunIntensity: 5.5,
            sunPosition: new THREE.Vector3(0, 0, 0),
            ambientColor: '#310404',
            ambientIntensity: 0.6,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 6, 24),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 48,
          },
          proceduralEffects: {
            dustDensity: 0.8,
            starCount: 2000,
            auroraIntensity: 0.0,
            solarFlareActivity: 1.0,
            nebulaGlowColor: '#b91c1c',
            cloudMotionSpeed: 0.003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'MARS_RADIATION':
        return {
          id: String(input.id),
          topicName: input.topic || '🛡️ Mars Magnetic Shield & Radiation',
          environmentType: 'MARS_RADIATION',
          primarySubject: 'MARS_RADIATION',
          supportingBodies: ['Mars', 'CosmicRadiationParticles', 'EarthShieldComparison'],
          lighting: {
            sunColor: '#ffedd5',
            sunIntensity: 3.2,
            sunPosition: new THREE.Vector3(-40, 10, 20),
            ambientColor: '#2a0c04',
            ambientIntensity: 0.45,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 7, 22),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.8,
            starCount: 3000,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.6,
            nebulaGlowColor: '#ef4444',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'STAR_TEMPERATURE':
        return {
          id: String(input.id),
          topicName: input.topic || '⭐ Star Color & Temperature Comparison',
          environmentType: 'STAR_TEMPERATURE',
          primarySubject: 'STAR_TEMPERATURE',
          supportingBodies: ['BlueGiantStar', 'YellowSunComparison', 'HeatShimmer'],
          lighting: {
            sunColor: '#38bdf8',
            sunIntensity: 5.0,
            sunPosition: new THREE.Vector3(-15, 0, 0),
            ambientColor: '#030712',
            ambientIntensity: 0.4,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'WIDE_ESTABLISHING',
            initialPos: new THREE.Vector3(0, 6, 26),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 46,
          },
          proceduralEffects: {
            dustDensity: 0.5,
            starCount: 5000,
            auroraIntensity: 0.3,
            solarFlareActivity: 0.7,
            nebulaGlowColor: '#0284c7',
            cloudMotionSpeed: 0.0005,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'OLYMPUS_MONS':
        return {
          id: String(input.id),
          topicName: input.topic || '🌋 Olympus Mons Volcanic Peak',
          environmentType: 'OLYMPUS_MONS',
          primarySubject: 'OLYMPUS_MONS',
          supportingBodies: ['MarsSurface', 'OlympusMonsVolcano', 'EverestComparisonHologram'],
          lighting: {
            sunColor: '#ffedd5',
            sunIntensity: 3.2,
            sunPosition: new THREE.Vector3(45, 15, 20),
            ambientColor: '#2a0c04',
            ambientIntensity: 0.5,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 5, 18),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 42,
          },
          proceduralEffects: {
            dustDensity: 0.8,
            starCount: 2500,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#b91c1c',
            cloudMotionSpeed: 0.0002,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      default:
        return {
          id: String(input.id),
          topicName: input.topic || 'Cosmic Space Explorer',
          environmentType: 'DEEP_SPACE',
          primarySubject: 'SUNLIGHT_JOURNEY',
          supportingBodies: ['Earth', 'Sun', 'Stars', 'SpaceDust'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 3.5,
            sunPosition: new THREE.Vector3(30, 10, 20),
            ambientColor: '#0a0e1a',
            ambientIntensity: 0.35,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'WIDE_ESTABLISHING',
            initialPos: new THREE.Vector3(0, 12, 28),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.4,
            starCount: 4000,
            auroraIntensity: 0.3,
            solarFlareActivity: 0.2,
            nebulaGlowColor: '#4f46e5',
            cloudMotionSpeed: 0.0003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };
    }
  }
}

export const aiSceneDirector = AISceneDirector.getInstance();
