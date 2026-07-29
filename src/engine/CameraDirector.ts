import * as THREE from 'three';
import gsap from 'gsap';

export type CameraMode =
  | 'CINEMATIC_FLYTHROUGH'
  | 'ORBIT_TARGET'
  | 'FOLLOW_OBJECT'
  | 'ASTRONAUT_POV'
  | 'EARTH_OBSERVER'
  | 'FREE_EXPLORE'
  | 'AUTO_FOCUS';

export interface CameraTransitionOptions {
  position?: THREE.Vector3 | [number, number, number];
  target?: THREE.Vector3 | [number, number, number];
  duration?: number;
  ease?: string;
  onComplete?: () => void;
}

export class CameraDirector {
  private currentMode: CameraMode = 'CINEMATIC_FLYTHROUGH';
  private camera: THREE.PerspectiveCamera | null = null;
  private controls: any | null = null;
  private currentTween: gsap.core.Tween | null = null;

  public attachCamera(camera: THREE.PerspectiveCamera, controls?: any): void {
    this.camera = camera;
    this.controls = controls;
  }

  public setMode(mode: CameraMode): void {
    this.currentMode = mode;
    if (this.controls) {
      this.controls.enabled = mode === 'FREE_EXPLORE' || mode === 'ORBIT_TARGET';
    }
  }

  public getMode(): CameraMode {
    return this.currentMode;
  }

  public transitionTo(options: CameraTransitionOptions): Promise<void> {
    return new Promise((resolve) => {
      if (!this.camera) {
        resolve();
        return;
      }

      const duration = options.duration ?? 2.0;
      const ease = options.ease ?? 'power2.inOut';

      const targetPos = options.position
        ? (Array.isArray(options.position) ? new THREE.Vector3(...options.position) : options.position.clone())
        : this.camera.position.clone();

      const targetLook = options.target
        ? (Array.isArray(options.target) ? new THREE.Vector3(...options.target) : options.target.clone())
        : (this.controls ? this.controls.target.clone() : new THREE.Vector3(0, 0, 0));

      if (this.currentTween) {
        this.currentTween.kill();
      }

      const dummyObj = {
        px: this.camera.position.x,
        py: this.camera.position.y,
        pz: this.camera.position.z,
        tx: this.controls ? this.controls.target.x : 0,
        ty: this.controls ? this.controls.target.y : 0,
        tz: this.controls ? this.controls.target.z : 0,
      };

      this.currentTween = gsap.to(dummyObj, {
        px: targetPos.x,
        py: targetPos.y,
        pz: targetPos.z,
        tx: targetLook.x,
        ty: targetLook.y,
        tz: targetLook.z,
        duration,
        ease,
        onUpdate: () => {
          if (this.camera) {
            this.camera.position.set(dummyObj.px, dummyObj.py, dummyObj.pz);
            if (this.controls) {
              this.controls.target.set(dummyObj.tx, dummyObj.ty, dummyObj.tz);
              this.controls.update();
            } else {
              this.camera.lookAt(dummyObj.tx, dummyObj.ty, dummyObj.tz);
            }
          }
        },
        onComplete: () => {
          if (options.onComplete) options.onComplete();
          resolve();
        },
      });
    });
  }

  public destroy(): void {
    if (this.currentTween) this.currentTween.kill();
    this.camera = null;
    this.controls = null;
  }
}
