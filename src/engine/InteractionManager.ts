import * as THREE from 'three';

export interface InteractionEvent {
  objectId: string;
  objectName: string;
  point: THREE.Vector3;
  nativeEvent: MouseEvent;
}

export type InteractionListener = (event: InteractionEvent) => void;

export class InteractionManager {
  private mouse = new THREE.Vector2();
  private listeners = new Set<InteractionListener>();
  private activeObjectId: string | null = null;

  public updateMousePosition(clientX: number, clientY: number, containerWidth: number, containerHeight: number): void {
    this.mouse.x = (clientX / containerWidth) * 2 - 1;
    this.mouse.y = -(clientY / containerHeight) * 2 + 1;
  }

  public setActiveObject(id: string | null): void {
    this.activeObjectId = id;
  }

  public getActiveObject(): string | null {
    return this.activeObjectId;
  }

  public addListener(listener: InteractionListener): void {
    this.listeners.add(listener);
  }

  public removeListener(listener: InteractionListener): void {
    this.listeners.delete(listener);
  }

  public notifyClick(event: InteractionEvent): void {
    this.activeObjectId = event.objectId;
    this.listeners.forEach((listener) => listener(event));
  }

  public clear(): void {
    this.listeners.clear();
    this.activeObjectId = null;
  }
}
