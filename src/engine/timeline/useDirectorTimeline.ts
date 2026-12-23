import {useCurrentFrame} from "remotion";

export type Easing = (progress: number) => number;
export interface TimelineStep {
  readonly id: string;
  readonly startFrame: number;
  readonly durationInFrames: number;
  readonly endFrame: number;
  readonly localFrame: number;
  readonly progress: number;
  readonly active: boolean;
}
export interface TimelineStepDefinition {
  readonly id: string;
  readonly startFrame: number;
  readonly durationInFrames: number;
}
export const easing = {
  linear: (t: number) => clamp(t),
  easeOutExpo: (t: number) => t >= 1 ? 1 : 1 - 2 ** (-10 * clamp(t)),
  easeInOutCubic: (t: number) => {
    const p = clamp(t);
    return p < 0.5 ? 4 * p * p * p : 1 - ((-2 * p + 2) ** 3) / 2;
  },
  snappySpring: (t: number) => {
    const p = clamp(t);
    return 1 - Math.exp(-8 * p) * Math.cos(11 * p);
  },
  smoothCamera: (t: number) => {
    const p = clamp(t);
    return p * p * (3 - 2 * p);
  },
} satisfies Record<string, Easing>;

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export class DirectorTimelineBuilder {
  private readonly definitions: TimelineStepDefinition[] = [];
  private cursor = 0;

  add(id: string, durationInFrames: number): this {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id)) throw new Error(`Invalid timeline step id: ${id}`);
    if (this.definitions.some((step) => step.id === id)) throw new Error(`Duplicate timeline step: ${id}`);
    if (!Number.isInteger(durationInFrames) || durationInFrames <= 0) {
      throw new Error(`Duration for "${id}" must be a positive integer frame count.`);
    }
    this.definitions.push({id, startFrame: this.cursor, durationInFrames});
    this.cursor += durationInFrames;
    return this;
  }

  get durationInFrames(): number {
    return this.cursor;
  }

  get steps(): readonly TimelineStepDefinition[] {
    return this.definitions;
  }

  resolve(frame: number): readonly TimelineStep[] {
    return this.definitions.map(({id, startFrame, durationInFrames}) => {
      const localFrame = Math.max(0, Math.min(durationInFrames, frame - startFrame));
      return {
        id,
        startFrame,
        durationInFrames,
        endFrame: startFrame + durationInFrames,
        localFrame,
        progress: clamp(localFrame / durationInFrames),
        active: frame >= startFrame && frame < startFrame + durationInFrames,
      };
    });
  }
}

export const createDirectorTimeline = () => new DirectorTimelineBuilder();

export const useDirectorTimeline = (timeline: DirectorTimelineBuilder) => {
  const frame = useCurrentFrame();
  const steps = timeline.resolve(frame);
  return {
    frame,
    durationInFrames: timeline.durationInFrames,
    steps,
    get: (id: string) => steps.find((step) => step.id === id),
  };
};
