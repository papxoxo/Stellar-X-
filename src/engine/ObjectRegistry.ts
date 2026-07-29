import * as THREE from 'three';

export interface RegisteredObject {
  id: string;
  name: string;
  object3D: THREE.Object3D;
  category?: string;
  metadata?: Record<string, any>;
}

export class ObjectRegistry {
  private registry = new Map<string, RegisteredObject>();

  public register(id: string, name: string, object3D: THREE.Object3D, category?: string, metadata?: Record<string, any>): void {
    this.registry.set(id, { id, name, object3D, category, metadata });
  }

  public unregister(id: string): void {
    this.registry.delete(id);
  }

  public get(id: string): RegisteredObject | undefined {
    return this.registry.get(id);
  }

  public getObject3D(id: string): THREE.Object3D | undefined {
    return this.registry.get(id)?.object3D;
  }

  public getAll(): RegisteredObject[] {
    return Array.from(this.registry.values());
  }

  public clear(): void {
    this.registry.clear();
  }
}
