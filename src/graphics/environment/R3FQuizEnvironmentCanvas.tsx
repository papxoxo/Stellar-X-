import React, { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import { aiSceneDirector } from '../../engine/director/AISceneDirector';
import { AIDirectedEnvironment } from './AIDirectedEnvironment';

interface Props {
  topic?: string;
  questionTitle?: string;
}

export const R3FQuizEnvironmentCanvas: React.FC<Props> = ({ topic = 'Space Science', questionTitle = 'Space Lesson' }) => {
  const blueprint = useMemo(() => {
    return aiSceneDirector.generateBlueprint({
      id: topic,
      title: questionTitle,
      topic,
      keywords: [topic, questionTitle, 'space', 'orbit'],
    });
  }, [topic, questionTitle]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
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
        <AIDirectedEnvironment blueprint={blueprint} />
      </Canvas>
    </div>
  );
};

export default R3FQuizEnvironmentCanvas;
