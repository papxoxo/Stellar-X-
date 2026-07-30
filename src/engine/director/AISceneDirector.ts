import * as THREE from 'three';

export type SpaceEnvironmentType =
  | 'LOW_EARTH_ORBIT'
  | 'DEEP_SPACE'
  | 'MARS_ORBIT'
  | 'MOON_SURFACE'
  | 'SUN_CORONA'
  | 'BLACK_HOLE'
  | 'URANUS_ATMOSPHERE'
  | 'NEBULA_CLUSTER'
  | 'ASTEROID_BELT';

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
  primarySubject: 'ISS' | 'EARTH' | 'SUN' | 'MARS' | 'MOON' | 'BLACK_HOLE' | 'URANUS' | 'ASTEROID';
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
    const textToAnalyze = `${input.title || ''} ${input.topic || ''} ${input.question || ''} ${input.statement || ''} ${input.learningObjective || ''} ${(input.keywords || []).join(' ')}`.toLowerCase();

    // 1. Semantic Domain Classifier
    let envType: SpaceEnvironmentType = 'DEEP_SPACE';

    if (textToAnalyze.includes('iss') || textToAnalyze.includes('international space station') || textToAnalyze.includes('orbit')) {
      envType = 'LOW_EARTH_ORBIT';
    } else if (textToAnalyze.includes('mars') || textToAnalyze.includes('canyon') || textToAnalyze.includes('olympus')) {
      envType = 'MARS_ORBIT';
    } else if (textToAnalyze.includes('moon') || textToAnalyze.includes('chandrayaan') || textToAnalyze.includes('lunar')) {
      envType = 'MOON_SURFACE';
    } else if (textToAnalyze.includes('black hole') || textToAnalyze.includes('gravity') || textToAnalyze.includes('event horizon')) {
      envType = 'BLACK_HOLE';
    } else if (textToAnalyze.includes('sun') || textToAnalyze.includes('solar') || textToAnalyze.includes('corona') || textToAnalyze.includes('flare')) {
      envType = 'SUN_CORONA';
    } else if (textToAnalyze.includes('uranus') || textToAnalyze.includes('tilt')) {
      envType = 'URANUS_ATMOSPHERE';
    } else if (textToAnalyze.includes('asteroid') || textToAnalyze.includes('impact') || textToAnalyze.includes('chicxulub')) {
      envType = 'ASTEROID_BELT';
    }

    // 2. Scientifically Tailored Blueprint Configuration
    switch (envType) {
      case 'LOW_EARTH_ORBIT':
        return {
          id: String(input.id),
          topicName: input.topic || 'Low Earth Orbit Mechanics',
          environmentType: 'LOW_EARTH_ORBIT',
          primarySubject: 'ISS',
          supportingBodies: ['Earth', 'Sun', 'Atmosphere', 'CloudLayer', 'NightLights'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 3.5,
            sunPosition: new THREE.Vector3(45, 8, 25),
            ambientColor: '#0c1427',
            ambientIntensity: 0.35,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 14, 28),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.3,
            starCount: 3500,
            auroraIntensity: 0.8,
            solarFlareActivity: 0.2,
            nebulaGlowColor: '#0284c7',
            cloudMotionSpeed: 0.0004,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      case 'MARS_ORBIT':
        return {
          id: String(input.id),
          topicName: input.topic || 'Martian Atmosphere & Geology',
          environmentType: 'MARS_ORBIT',
          primarySubject: 'MARS',
          supportingBodies: ['Mars', 'Sun', 'Phobos', 'Deimos', 'DustStorm'],
          lighting: {
            sunColor: '#ffedd5',
            sunIntensity: 2.8,
            sunPosition: new THREE.Vector3(50, 10, 30),
            ambientColor: '#2a0c04',
            ambientIntensity: 0.45,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'CLOSE_INSPECTION',
            initialPos: new THREE.Vector3(0, 10, 22),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 42,
          },
          proceduralEffects: {
            dustDensity: 0.9,
            starCount: 2000,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.1,
            nebulaGlowColor: '#c25535',
            cloudMotionSpeed: 0.0001,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-left' },
        };

      case 'BLACK_HOLE':
        return {
          id: String(input.id),
          topicName: input.topic || 'Gravitational Dilation & Singularity',
          environmentType: 'BLACK_HOLE',
          primarySubject: 'BLACK_HOLE',
          supportingBodies: ['AccretionDisk', 'PhotonRing', 'DistortedStars'],
          lighting: {
            sunColor: '#38bdf8',
            sunIntensity: 4.5,
            sunPosition: new THREE.Vector3(0, 0, 0),
            ambientColor: '#020617',
            ambientIntensity: 0.2,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'GRAVITATIONAL_LENSING_FLYBY',
            initialPos: new THREE.Vector3(0, 8, 30),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 50,
          },
          proceduralEffects: {
            dustDensity: 0.8,
            starCount: 4500,
            auroraIntensity: 0.0,
            solarFlareActivity: 0.9,
            nebulaGlowColor: '#7c3aed',
            cloudMotionSpeed: 0.002,
            atmosphericShimmer: false,
          },
          smartPlacementHUD: { preferredPosition: 'bottom-left' },
        };

      case 'SUN_CORONA':
        return {
          id: String(input.id),
          topicName: input.topic || 'Solar Physics & Radiation',
          environmentType: 'SUN_CORONA',
          primarySubject: 'SUN',
          supportingBodies: ['SunCore', 'CoronaGlow', 'SolarFlares', 'Prominences'],
          lighting: {
            sunColor: '#fffde4',
            sunIntensity: 5.0,
            sunPosition: new THREE.Vector3(0, 0, 0),
            ambientColor: '#1c0a00',
            ambientIntensity: 0.5,
            shadowConeEnabled: false,
          },
          cameraConfig: {
            style: 'SLOW_ORBITAL_SWEEP',
            initialPos: new THREE.Vector3(0, 5, 20),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 48,
          },
          proceduralEffects: {
            dustDensity: 0.6,
            starCount: 1500,
            auroraIntensity: 0.0,
            solarFlareActivity: 1.0,
            nebulaGlowColor: '#ea580c',
            cloudMotionSpeed: 0.003,
            atmosphericShimmer: true,
          },
          smartPlacementHUD: { preferredPosition: 'top-right' },
        };

      default:
        return {
          id: String(input.id),
          topicName: input.topic || 'Cosmic Deep Space',
          environmentType: 'DEEP_SPACE',
          primarySubject: 'EARTH',
          supportingBodies: ['Earth', 'Sun', 'Stars', 'SpaceDust'],
          lighting: {
            sunColor: '#ffffff',
            sunIntensity: 3.0,
            sunPosition: new THREE.Vector3(40, 10, 20),
            ambientColor: '#0a0e1a',
            ambientIntensity: 0.3,
            shadowConeEnabled: true,
          },
          cameraConfig: {
            style: 'WIDE_ESTABLISHING',
            initialPos: new THREE.Vector3(0, 15, 32),
            targetPos: new THREE.Vector3(0, 0, 0),
            fov: 45,
          },
          proceduralEffects: {
            dustDensity: 0.4,
            starCount: 4000,
            auroraIntensity: 0.3,
            solarFlareActivity: 0.1,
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
