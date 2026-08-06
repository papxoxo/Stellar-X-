import React, { useMemo } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { aiSceneDirector } from '../../../engine/director/AISceneDirector';
import { AIDirectedEnvironment } from './AIDirectedEnvironment';

interface Props {
  topic?: string;
  questionTitle?: string;
  visualization?: string;
}

const SmoothCameraController: React.FC<{ targetPos: THREE.Vector3; targetLookAt: THREE.Vector3 }> = ({
  targetPos,
  targetLookAt,
}) => {
  const { camera } = useThree();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    // Gentle floating breathing parallax motion
    const floatX = Math.sin(t * 0.4) * 0.4;
    const floatY = Math.cos(t * 0.3) * 0.3;

    const desiredPos = new THREE.Vector3(
      targetPos.x + floatX,
      targetPos.y + floatY,
      targetPos.z
    );

    // Smooth 0.8s–1.2s camera glide transition
    camera.position.lerp(desiredPos, delta * 2.2);
    camera.lookAt(targetLookAt);
  });

  return null;
};

export const R3FQuizEnvironmentCanvas: React.FC<Props> = ({
  topic = 'Space Science',
  questionTitle = 'Space Lesson',
  visualization,
}) => {
  const blueprint = useMemo(() => {
    return aiSceneDirector.generateBlueprint({
      id: topic,
      title: questionTitle,
      topic,
      question: questionTitle,
      statement: questionTitle,
      visualization,
      keywords: [topic, questionTitle, visualization || '', 'space', 'orbit'],
    });
  }, [topic, questionTitle, visualization]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false }}
      >
        <PerspectiveCamera
          makeDefault
          position={blueprint.cameraConfig.initialPos.toArray()}
          fov={blueprint.cameraConfig.fov}
        />
        <SmoothCameraController
          targetPos={blueprint.cameraConfig.initialPos}
          targetLookAt={blueprint.cameraConfig.targetPos}
        />
        <AIDirectedEnvironment blueprint={blueprint} />
      </Canvas>

      {/* Dark Vignette & Readability Mask Overlay for 100% Text & UI Contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(5,5,16,0.2) 0%, rgba(5,5,16,0.65) 70%, rgba(3,3,12,0.92) 100%)',
        }}
      />
    </div>
  );
};

export default R3FQuizEnvironmentCanvas;
