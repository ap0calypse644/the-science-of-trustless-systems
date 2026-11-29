import Notes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';
import '../illustration/theme.css';
import { createPresenterBar } from '../engine/controls';
import { connectPresenter, type SceneRegistration } from '../engine/presenter';
import '../engine/engine.css';
import { bindShortcuts } from '../engine/navigation';
import { createDeck } from '../engine/shell';
import { slides, type TalkSlide } from './slides';
import './talk.css';

const root = document.querySelector<HTMLElement>('main')!;
const list = root.querySelector<HTMLElement>('.slides')!;
const params = new URLSearchParams(location.search);
const staging = root.hasAttribute('data-staging');
const print = !staging && params.has('print');
const stage = root.dataset.staging;
const m5a = stage === 'm5a' ? await import('./m5a/stills') : undefined;
const review = stage === 'm7' ? await import('./m7/stills')
  : stage === 'm6g' ? await import('./m6g/stills')
  : stage === 'm6f' ? await import('./m6f/stills')
  : stage === 'm6e' ? await import('./m6e/stills')
  : stage === 'm6d' ? await import('./m6d/stills')
  : stage === 'm6c' ? await import('./m6c/stills')
  : stage === 'm6b' ? await import('./m6b/stills')
  : stage === 'm6a' ? await import('./m6a/stills')
  : stage === 'm5h' ? await import('./m5h/stills')
  : stage === 'm5g' ? await import('./m5g/stills')
  : stage === 'm5f' ? await import('./m5f/stills')
  : stage === 'm5e' ? await import('./m5e/stills')
  : stage === 'm5d' ? await import('./m5d/stills')
  : stage === 'm5c' ? await import('./m5c/stills')
  : stage === 'm5b' ? await import('./m5b/stills')
  : staging ? m5a ?? await import('./two-generals/stills') : undefined;
const registry = new Map<string, SceneRegistration>();
const entries: readonly TalkSlide[] = review?.stills ?? slides;

for (const { id, composition, notes, scene, print: printComposition } of entries) {
  const section = document.createElement('section');
  section.id = id;
  section.innerHTML = print ? printComposition ?? composition : composition;
  if (scene && !print) {
    const mount = document.createElement('div');
    mount.className = 'scene-root';
    section.firstElementChild!.classList.add('scene-baseline');
    section.prepend(mount);
    registry.set(id, { root: mount, scene });
  } else {
    registry.set(id, { root: section });
  }
  if (!print) {
    const aside = document.createElement('aside');
    aside.className = 'notes';
    for (const paragraph of notes.split('\n\n')) {
      const block = document.createElement('p');
      block.textContent = paragraph;
      aside.append(block);
    }
    section.append(aside);
  }
  list.append(section);
}

if (print) {
  root.classList.replace('reveal', 'print-deck');
  const fitPrintPreview = () => root.style.setProperty('--print-scale', String(Math.min(1, list.clientWidth / 1920)));
  fitPrintPreview();
  new ResizeObserver(fitPrintPreview).observe(list);
} else {
  const notes = Notes();
  const deck = createDeck(notes);
  await deck.initialize();
  m5a?.connectLocalMeme(root);
  if (!staging) {
    connectPresenter(deck, notes, root, createPresenterBar(), registry, params.has('receiver'), false);
  } else if (!params.has('receiver')) {
    let lifetime: AbortController;
    const connect = () => {
      lifetime = new AbortController();
      bindShortcuts(deck, { openNotes: () => notes.open() }, lifetime.signal);
    };
    connect();
    window.addEventListener('pagehide', () => lifetime.abort());
    window.addEventListener('pageshow', (event) => {
      if (event.persisted) connect();
    });
  }
}
