import React, { Suspense, useRef, useState, useCallback, useEffect } from 'react';
import Spline from '@splinetool/react-spline';
import { motion, AnimatePresence } from 'framer-motion';

export interface SplineSceneProps {
  sceneUrl?: string;
  className?: string;
  onLoad?: (spline: any) => void;
  onMouseDown?: (e: any) => void;
  onMouseOver?: (e: any) => void;
  onObjectClick?: (objectName: string) => void;
  fallbackComponent?: React.ReactNode;
}

export const SplineScene: React.FC<SplineSceneProps> = ({
  sceneUrl,
  className = 'w-full h-full',
  onLoad,
  onMouseDown,
  onMouseOver,
  onObjectClick,
  fallbackComponent,
}) => {
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(sceneUrl));
  const [hasError, setHasError] = useState<boolean>(false);
  const splineRef = useRef<any>(null);

  const handleSplineLoad = useCallback((splineApp: any) => {
    splineRef.current = splineApp;
    setIsLoading(false);
    setHasError(false);
    if (onLoad) onLoad(splineApp);
  }, [onLoad]);

  const handleSplineError = useCallback((err: any) => {
    console.warn('Spline scene failed to load or sceneUrl not provided:', err);
    setIsLoading(false);
    setHasError(true);
  }, []);

  const handleMouseDownEvent = useCallback((e: any) => {
    if (onMouseDown) onMouseDown(e);
    if (onObjectClick && e?.target?.name) {
      onObjectClick(e.target.name);
    }
  }, [onMouseDown, onObjectClick]);

  useEffect(() => {
    if (!sceneUrl) {
      setIsLoading(false);
      setHasError(true);
    } else {
      setIsLoading(true);
      setHasError(false);
    }
  }, [sceneUrl]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      splineRef.current = null;
    };
  }, []);

  if (hasError || !sceneUrl) {
    return (
      <div className={`relative ${className}`}>
        {fallbackComponent || (
          <div className="w-full h-full flex items-center justify-center bg-slate-950/40 rounded-2xl border border-slate-800/40">
            <div className="text-center p-4">
              <span className="font-orbitron text-xs text-cyan-400 uppercase tracking-widest block mb-1">
                Spline Ready Engine
              </span>
              <span className="text-xs text-slate-500 font-inter">
                Waiting for custom Spline scene asset URL...
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Loading Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-md rounded-2xl"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mb-3" />
            <span className="font-orbitron text-xs font-bold text-cyan-400 uppercase tracking-widest">
              Loading 3D Spline Scene...
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <Suspense fallback={null}>
        <Spline
          scene={sceneUrl}
          onLoad={handleSplineLoad}
          onError={handleSplineError}
          onMouseDown={handleMouseDownEvent}
          onMouseOver={onMouseOver}
          className="w-full h-full block"
        />
      </Suspense>
    </div>
  );
};

export default SplineScene;
