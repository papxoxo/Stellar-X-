import gsap from 'gsap';

export interface TimelineEventCallback {
  time: number;
  callback: () => void;
}

export class TimelineEngine {
  private timeline: gsap.core.Timeline;
  private isPaused: boolean = false;
  private speedScale: number = 1;

  constructor() {
    this.timeline = gsap.timeline({ paused: false });
  }

  public getRawTimeline(): gsap.core.Timeline {
    return this.timeline;
  }

  public play(): void {
    this.isPaused = false;
    this.timeline.play();
  }

  public pause(): void {
    this.isPaused = true;
    this.timeline.pause();
  }

  public resume(): void {
    this.isPaused = false;
    this.timeline.resume();
  }

  public reverse(): void {
    this.timeline.reverse();
  }

  public seek(timeInSeconds: number): void {
    this.timeline.seek(timeInSeconds);
  }

  public setTimeScale(speed: number): void {
    this.speedScale = speed;
    this.timeline.timeScale(speed);
  }

  public getTimeScale(): number {
    return this.speedScale;
  }

  public getCurrentTime(): number {
    return this.timeline.time();
  }

  public getTotalDuration(): number {
    return this.timeline.duration();
  }

  public getIsPaused(): boolean {
    return this.isPaused;
  }

  public addEvent(time: number, callback: () => void): void {
    this.timeline.add(callback, time);
  }

  public clear(): void {
    this.timeline.clear();
    this.isPaused = false;
    this.speedScale = 1;
  }

  public destroy(): void {
    this.timeline.kill();
  }
}
