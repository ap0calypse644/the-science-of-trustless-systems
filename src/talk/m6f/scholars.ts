import { text } from './art';

type Scholar = 'Tartaglia' | 'Fior';
type Pose = 'offer' | 'think' | 'write' | 'proud' | 'defeated' | 'shocked';

const gestures: Record<Pose, string> = {
  offer: 'M-1 57Q-28 59-44 84m45-26Q35 66 66 45l14-2',
  think: 'M-1 57Q-40 68-40 96Q-27 88-14 31m15 27Q40 68 49 96',
  write: 'M-1 57Q-27 66-29 93l30 11m0-46Q29 55 48 86l25 0',
  proud: 'M-1 57Q-46 79-29 103l14-11m16-34Q42 78 29 103l-14-11',
  defeated: 'M-1 57Q-30 74-23 110m24-52Q32 78 27 113',
  shocked: 'M-1 57Q-35 63-46 38l-6-12m53 32Q34 61 44 31l4-8',
};

export function scholar(name: Scholar, pose: Pose, x: number, y: number, scale: number, mirror = false): string {
  const tartaglia = name === 'Tartaglia';
  const expression = pose === 'shocked'
    ? 'M-19-11l13-5m15 0 13 5M-13-2v5m27-5v5M-6 21a7 10 0 1 0 14 0a7 10 0 1 0-14 0'
    : pose === 'think' || pose === 'defeated'
      ? 'M-20-9l13 4m15 0 13-7M-11 2v4m25-6v4M-9 23q11-7 23-2'
      : 'M-20-8q6-6 13-2m15 0q8-5 14 0M-12 0v5m27-5v5M-11 19q12 10 23-1';
  return `<g data-scholar="${name}" transform="translate(${x} ${y}) scale(${mirror ? -scale : scale} ${scale})">
    <path class="scholar-ink" d="M-2 111Q-14 149-28 168l-15 2m41-59Q23 143 24 170l16-1"/>
    <path class="${tartaglia ? 'cloak-blue' : 'cloak-plum'}" d="M-13 46Q4 43 17 47L28 111Q1 121-28 111Z"/>
    <path class="scholar-ink" d="M-12 49l12 18 16-19m-15 20 1 40${gestures[pose]}"/>
    <path class="scholar-head" d="M-33-5Q-28-39 4-38Q33-33 36-7L31 22Q18 45-4 42Q-32 37-35 13Z"/>
    <path class="scholar-ink" d="${expression}"/>
    ${tartaglia
      ? '<path class="scholar-ink" d="M-32 12q6 29 25 32L0 33l8 13q15-9 23-25M-19 29l8 9m24-1 8-7"/><path class="cloak-blue" d="M-42-17Q-32-42-10-53Q20-56 35-33L42-23Q8-13-42-17Z"/><path class="gold" d="M-12-45q-8-19 7-37 9 18-7 37Z"/>'
      : '<path class="scholar-ink" d="M-32-5q-10 15 0 24m64-28q9 11 1 22m-64-29 8 18"/><path class="cloak-plum" d="M-45-28Q-44-49-17-52L27-48Q51-39 45-24Q1-16-45-28Z"/>'}
  </g>`;
}

export function scholarName(name: Scholar, x: number, y: number): string {
  return text(x, y, name === 'Fior' ? 'Antonio Maria Fior' : name, 'voice');
}

export function lockedScroll(x: number, y: number, scale = 1): string {
  return `<g data-locked-formula transform="translate(${x} ${y}) scale(${scale})">
    <path class="paper" d="M-94-46l29-14 168 36q14 17-1 37L-71-12Z"/>
    <path class="ink-line" d="M-90-43q26 11 19 30M-72-49l151 30"/>
    <path class="wood" d="M-119-5Q0-14 117-4v66q-117 11-235-2Z"/>
    <path class="ink-line" d="M-114 26h229m-206 19h61m72-1h54"/>
    <path class="gold" d="M-18 22V4a18 18 0 0 1 36 0v18h-9V5a9 9 0 0 0-18 0v17Z"/>
    <rect class="gold" x="-24" y="21" width="48" height="30" rx="4"/>
    <path class="ink-line" d="M0 34v7"/>
  </g>`;
}
