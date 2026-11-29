import Reveal from 'reveal.js';
import type { NotesPlugin } from 'reveal.js/plugin/notes';

export function createDeck(notes: NotesPlugin) {
  const deck = new Reveal({
    width: 1920,
    height: 1080,
    margin: 0.004,
    maxScale: 1,
    keyboard: false,
    overview: true,
    controls: false,
    progress: false,
    slideNumber: 'c/t',
    hash: true,
    autoSlide: 0,
    transition: 'none',
    backgroundTransition: 'none',
    plugins: [notes],
  });
  if (window.parent !== window && new URLSearchParams(location.search).has('receiver')) {
    window.addEventListener('message', (event: MessageEvent) => {
      const config = deck.getConfig();
      if (!config.postMessageEvents || event.source !== window.parent || event.origin !== location.origin
        || typeof event.data !== 'string') return;
      let message: { method?: string; args?: [Parameters<typeof deck.setState>[0]] } | null;
      try {
        message = JSON.parse(event.data);
      } catch {
        return;
      }
      const state = message?.args?.[0];
      if (message?.method !== 'setState' || !state || typeof state !== 'object') return;

      // Reveal Notes can mistake a late preview echo for speaker-driven navigation.
      // Apply the parent's state locally without rebroadcasting its synchronous events.
      event.stopImmediatePropagation();
      config.postMessageEvents = false;
      try {
        deck.setState(state);
      } finally {
        config.postMessageEvents = true;
      }
    }, { capture: true });
  }
  return deck;
}
